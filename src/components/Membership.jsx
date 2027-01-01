import { Download, FileText } from 'lucide-react';
import { membershipFormPdf } from '../assets/image';
import '../styles/Membership.css';

const steps = [
    {
        number: '01',
        badgeClass: 'membership-step-badge--brown',
        title: 'අයදුම්පත බාගත කරන්න',
        desc: 'පහත බොත්තම මගින් සාමාජික අයදුම්පත (PDF) බාගත කරගන්න.',
    },
    {
        number: '02',
        badgeClass: 'membership-step-badge--rose',
        title: 'තොරතුරු සම්පූර්ණ කරන්න',
        desc: 'අයදුම්පතේ ඇති සියලුම තොරතුරු නිවැරදිව සම්පූර්ණ කරන්න.',
    },
    {
        number: '03',
        badgeClass: 'membership-step-badge--yellow',
        title: 'අපට භාර දෙන්න',
        desc: 'සම්පූර්ණ කරන ලද අයදුම්පත අපගේ කාර්යාලයට හෝ ලේකම් වෙත භාර දෙන්න.',
    },
];

const Membership = () => {
    const handleGetForm = () => {
        // Open for viewing in a new tab
        window.open(membershipFormPdf, '_blank', 'noopener,noreferrer');

        // Trigger download
        const link = document.createElement('a');
        link.href = membershipFormPdf;
        link.download = 'kudaoyaAsaranaSarana.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <section id="membership" className="membership-section">
            <div className="membership-container">
                <div className="membership-left">
                    <p className="membership-eyebrow">
                        JOIN OUR COMMUNITY • සාමාජිකත්වය
                    </p>

                    <h2 className="membership-heading">
                        අප සමග එක්වන්න
                    </h2>

                    <p className="membership-subtext">
                        අපගේ සමිතියේ සාමාජිකත්වය ලබා ගැනීම මගින් ඔබටත් ප්‍රජා සංවර්ධන කටයුතු සඳහා දායක විය හැකිය.
                    </p>

                    <div className="membership-steps">
                        {steps.map((step) => (
                            <div key={step.number} className="membership-step-card">
                                <span className={`membership-step-badge ${step.badgeClass}`}>
                                    {step.number}
                                </span>
                                <div className="membership-step-text">
                                    <h3 className="membership-step-title">{step.title}</h3>
                                    <p className="membership-step-sub">{step.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="membership-right">
                    <div className="membership-card">
                        <div className="membership-card-icon">
                            <FileText size={26} strokeWidth={2} aria-hidden="true" />
                        </div>

                        <h3 className="membership-card-title">
                            ඔන්ලයින් සාමාජික අයදුම්පත
                        </h3>

                        <p className="membership-card-desc">
                            සාමාජික අයදුම්පත PDF ලෙස බාගත කර, නිවැරදිව සම්පූර්ණ කර අපවෙත භාර දෙන්න.
                        </p>

                        <button
                            id="get-membership-form-btn"
                            type="button"
                            className="membership-cta-btn"
                            onClick={handleGetForm}
                        >
                            <Download size={18} strokeWidth={2.2} aria-hidden="true" />
                            <span>අයදුම්පත ලබාගන්න (PDF)</span>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Membership;
