import { useState, useRef, useEffect } from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { FiAlertCircle, FiCheckCircle } from 'react-icons/fi';
import { useData } from '../context/DataContext';
import '../styles/Contact.css';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const sanitizeInput = (value) =>
    (value || '')
        .replace(/[<>]/g, '')
        .replace(/javascript:/gi, '')
        .trim();

const validateField = (field, value) => {
    const trimmed = sanitizeInput(value);

    if (field === 'name') {
        if (!trimmed) return 'කරුණාකර ඔබගේ නම ඇතුළත් කරන්න.';
        if (trimmed.length < 3) return 'නම සඳහා අවම වශයෙන් අකුරු 3ක් ඇතුළත් කරන්න.';
        return '';
    }

    if (field === 'email') {
        if (!trimmed) return 'කරුණාකර ඔබගේ විද්‍යුත් තැපැල් ලිපිනය ඇතුළත් කරන්න.';
        if (!emailRegex.test(trimmed)) return 'කරුණාකර වලංගු විද්‍යුත් තැපැල් ලිපිනයක් ඇතුළත් කරන්න (උදා: name@email.com).';
        return '';
    }

    if (field === 'phone') {
        if (!trimmed) return 'කරුණාකර ඔබගේ දුරකථන අංකය ඇතුළත් කරන්න.';
        const cleaned = trimmed.replace(/[\s\-()]/g, '');
        const validSriLanka = /^(\+94|94|0)?[1-9]\d{8}$/.test(cleaned);
        if (!validSriLanka) {
            return 'කරුණාකර වලංගු දුරකථන අංකයක් ඇතුළත් කරන්න (උදා: +94 77 123 4567 හෝ 0771234567).';
        }
        return '';
    }

    if (field === 'message') {
        if (!trimmed) return 'කරුණාකර ඔබගේ පණිවිඩය ඇතුළත් කරන්න.';
        if (trimmed.length < 10) return 'පණිවිඩය සඳහා අවම වශයෙන් අකුරු 10ක් ඇතුළත් කරන්න.';
        return '';
    }

    return '';
};

const validateAll = (data) => ({
    name: validateField('name', data.name),
    email: validateField('email', data.email),
    phone: validateField('phone', data.phone),
    message: validateField('message', data.message),
});

const initialForm = {
    name: '',
    email: '',
    phone: '',
    message: '',
    website: '', // honeypot field
};

const SUBMIT_COOLDOWN_SECONDS = 10;

const Contact = () => {
    const { addArrayItem } = useData();
    const [formData, setFormData] = useState(initialForm);
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});
    const [submitSuccess, setSubmitSuccess] = useState(false);
    const [cooldown, setCooldown] = useState(0);

    const nameRef = useRef(null);
    const emailRef = useRef(null);
    const phoneRef = useRef(null);
    const messageRef = useRef(null);

    useEffect(() => {
        if (cooldown <= 0) return undefined;
        const timer = setInterval(() => {
            setCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
        }, 1000);
        return () => clearInterval(timer);
    }, [cooldown]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (submitSuccess) setSubmitSuccess(false);

        if (touched[name]) {
            setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
        }
    };

    const handleBlur = (e) => {
        const { name, value } = e.target;
        setTouched((prev) => ({ ...prev, [name]: true }));
        setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Cooldown guard
        if (cooldown > 0) return;

        // Honeypot anti-spam check (silently ignore bots)
        if (formData.website && formData.website.trim().length > 0) {
            setFormData(initialForm);
            return;
        }

        const nextErrors = validateAll(formData);
        setErrors(nextErrors);
        setTouched({ name: true, email: true, phone: true, message: true });

        const firstInvalid = ['name', 'email', 'phone', 'message'].find((key) => nextErrors[key]);
        if (firstInvalid) {
            const refMap = { name: nameRef, email: emailRef, phone: phoneRef, message: messageRef };
            refMap[firstInvalid]?.current?.focus();
            return;
        }

        const cleanedData = {
            name: sanitizeInput(formData.name),
            email: sanitizeInput(formData.email),
            phone: sanitizeInput(formData.phone),
            message: sanitizeInput(formData.message),
        };

        // Save to DataContext inquiry storage
        addArrayItem('inquiries', {
            ...cleanedData,
            status: 'Unread',
            date: new Date().toISOString().split('T')[0],
        });

        const phoneNumber = '94712575516';
        const message =
            `*Kudaoya Asarana Sarana Samithiya - New Contact*\n\n` +
            `*නම (Name):* ${cleanedData.name}\n` +
            `*විද්‍යුත් තැපෑල (Email):* ${cleanedData.email}\n` +
            `*දුරකථන (Phone):* ${cleanedData.phone}\n\n` +
            `*පණිවිඩය (Message):*\n${cleanedData.message}`;

        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

        setFormData(initialForm);
        setErrors({});
        setTouched({});
        setSubmitSuccess(true);
        setCooldown(SUBMIT_COOLDOWN_SECONDS);
    };

    const messageLength = formData.message.trim().length;

    return (
        <section id="contact" className="contact-section">
            <div className="contact-container">
                {/* Left Info Column */}
                <div className="contact-left">
                    <p className="contact-eyebrow">
                        GET IN TOUCH • සම්බන්ධ වන්න
                    </p>

                    <h2 className="contact-heading">
                        අප හා සම්බන්ධ වන්න
                    </h2>

                    <p className="contact-intro">
                        ඔබට අප හා සම්බන්ධ වීමට අවශ්‍ය නම් හෝ සමාජ සත්කාර සඳහා දායක වීමට කැමති නම්, කරුණාකර පහත තොරතුරු භාවිතා කර අප වෙත පණිවිඩයක් එවන්න.
                    </p>

                    <div className="contact-cards">
                        <div className="contact-info-card">
                            <span className="contact-info-icon contact-info-icon--rose">
                                <MapPin size={20} strokeWidth={2} aria-hidden="true" />
                            </span>
                            <div className="contact-info-body">
                                <h3 className="contact-info-title">ප්‍රධාන කාර්යාලය / ලිපිනය</h3>
                                <p className="contact-info-text">
                                    ආලෝක මාවත, කුඩාඔය, පිළිමතලාව, ශ්‍රී ලංකාව
                                </p>
                            </div>
                        </div>

                        <div className="contact-info-card">
                            <span className="contact-info-icon contact-info-icon--brown">
                                <Phone size={20} strokeWidth={2} aria-hidden="true" />
                            </span>
                            <div className="contact-info-body">
                                <h3 className="contact-info-title">දුරකථන අංක</h3>
                                <span className="contact-info-line">+94 77 123 4567</span>
                                <span className="contact-info-line">+94 34 223 4567</span>
                            </div>
                        </div>

                        <div className="contact-info-card">
                            <span className="contact-info-icon contact-info-icon--black">
                                <Mail size={20} strokeWidth={2} aria-hidden="true" />
                            </span>
                            <div className="contact-info-body">
                                <h3 className="contact-info-title">විද්‍යුත් තැපෑල</h3>
                                <span className="contact-info-line">info@kudaoyaasarana.lk</span>
                                <span className="contact-info-line">support@kudaoya.org</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Form Card */}
                <div className="contact-right">
                    <form className="contact-form-card" onSubmit={handleSubmit} noValidate>
                        {/* Honeypot anti-spam field */}
                        <div className="contact-honeypot" aria-hidden="true">
                            <label htmlFor="website">Website</label>
                            <input
                                type="text"
                                id="website"
                                name="website"
                                value={formData.website}
                                onChange={handleChange}
                                tabIndex={-1}
                                autoComplete="off"
                            />
                        </div>
                        {submitSuccess && (
                            <div className="contact-success-banner" role="status">
                                <FiCheckCircle size={18} className="contact-success-icon" aria-hidden="true" />
                                <span>ඔබගේ පණිවිඩය සාර්ථකව සූදානම් කර WhatsApp වෙත යොමු කරන ලදී!</span>
                            </div>
                        )}

                        <div className="contact-form-row-2">
                            <div className="contact-field">
                                <label htmlFor="name" className="contact-label">
                                    ඔබගේ නම <span className="contact-required">*</span>
                                </label>
                                <input
                                    ref={nameRef}
                                    type="text"
                                    id="name"
                                    name="name"
                                    maxLength={100}
                                    className={`contact-input ${errors.name ? 'is-invalid' : ''}`}
                                    value={formData.name}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    placeholder="ඔබගේ සම්පූර්ණ නම"
                                    aria-invalid={Boolean(errors.name)}
                                    aria-describedby={errors.name ? 'name-error' : undefined}
                                />
                                {errors.name && (
                                    <p id="name-error" className="contact-error-msg" role="alert">
                                        <FiAlertCircle size={13} aria-hidden="true" />
                                        <span>{errors.name}</span>
                                    </p>
                                )}
                            </div>

                            <div className="contact-field">
                                <label htmlFor="email" className="contact-label">
                                    විද්‍යුත් තැපෑල <span className="contact-required">*</span>
                                </label>
                                <div className="contact-input-wrap">
                                    <span className="contact-input-icon" aria-hidden="true">
                                        <Mail size={15} strokeWidth={2} />
                                    </span>
                                    <input
                                        ref={emailRef}
                                        type="email"
                                        id="email"
                                        name="email"
                                        maxLength={120}
                                        className={`contact-input contact-input--with-icon ${errors.email ? 'is-invalid' : ''}`}
                                        value={formData.email}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        placeholder="example@email.com"
                                        aria-invalid={Boolean(errors.email)}
                                        aria-describedby={errors.email ? 'email-error' : undefined}
                                    />
                                </div>
                                {errors.email && (
                                    <p id="email-error" className="contact-error-msg" role="alert">
                                        <FiAlertCircle size={13} aria-hidden="true" />
                                        <span>{errors.email}</span>
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="contact-field">
                            <label htmlFor="phone" className="contact-label">
                                දුරකථන අංකය <span className="contact-required">*</span>
                            </label>
                            <input
                                ref={phoneRef}
                                type="tel"
                                id="phone"
                                name="phone"
                                maxLength={20}
                                className={`contact-input ${errors.phone ? 'is-invalid' : ''}`}
                                value={formData.phone}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                placeholder="+94 7X XXX XXXX"
                                aria-invalid={Boolean(errors.phone)}
                                aria-describedby={errors.phone ? 'phone-error' : undefined}
                            />
                            {errors.phone && (
                                <p id="phone-error" className="contact-error-msg" role="alert">
                                    <FiAlertCircle size={13} aria-hidden="true" />
                                    <span>{errors.phone}</span>
                                </p>
                            )}
                        </div>

                        <div className="contact-field">
                            <div className="contact-label-row">
                                <label htmlFor="message" className="contact-label">
                                    පණිවිඩය <span className="contact-required">*</span>
                                </label>
                                <span
                                    className={`contact-char-count ${
                                        messageLength >= 10 ? 'is-valid' : ''
                                    }`}
                                >
                                    {messageLength} / 10+
                                </span>
                            </div>
                            <textarea
                                ref={messageRef}
                                id="message"
                                name="message"
                                rows="4"
                                maxLength={1000}
                                className={`contact-textarea ${errors.message ? 'is-invalid' : ''}`}
                                value={formData.message}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                placeholder="ඔබගේ අදහස හෝ විමසීම මෙහි ලියන්න..."
                                aria-invalid={Boolean(errors.message)}
                                aria-describedby={errors.message ? 'message-error' : undefined}
                            />
                            {errors.message && (
                                <p id="message-error" className="contact-error-msg" role="alert">
                                    <FiAlertCircle size={13} aria-hidden="true" />
                                    <span>{errors.message}</span>
                                </p>
                            )}
                        </div>

                        <div className="contact-submit-wrap">
                            <button
                                type="submit"
                                className="contact-submit-btn"
                                disabled={cooldown > 0}
                            >
                                <Send size={16} strokeWidth={2.2} aria-hidden="true" />
                                <span>
                                    {cooldown > 0
                                        ? `තත්පර ${cooldown}කින් නැවත...`
                                        : 'පණිවිඩය යවන්න (Send)'}
                                </span>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
