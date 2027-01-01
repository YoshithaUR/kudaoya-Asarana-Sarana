import { footerBg, logoImg } from '../assets/image';
import '../styles/Footer.css';

const quickLinks = [
    { label: 'මුල් පිටුව', href: '#home' },
    { label: 'අප ගැන සහ ඉතිහාසය', href: '#about' },
    { label: 'අපගේ කණ්ඩායම', href: '#team' },
    { label: 'සේවා', href: '#services' },
    { label: 'ව්‍යාපෘති', href: '#projects' },
    { label: 'සම්බන්ධ වන්න', href: '#contact' },
];

const Footer = ({ onNavigate }) => {
    const handleFooterNav = (e, href) => {
        e.preventDefault();
        if (onNavigate) {
            if (href === '#history') {
                onNavigate('history', '#history');
            } else {
                onNavigate('home', href);
            }
        } else {
            window.history.pushState(null, '', href);
            const el = document.querySelector(href);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <footer className="site-footer">
            <img
                src={footerBg}
                alt=""
                aria-hidden="true"
                className="footer-bg-img"
            />
            <div className="footer-bg-overlay" aria-hidden="true" />

            <div className="footer-main">
                {/* Left Brand Column */}
                <div className="footer-brand-col">
                    <div className="footer-brand-row">
                        <img
                            src={logoImg}
                            alt="Kudaoya Asarana Sarana Logo"
                            className="footer-logo"
                        />
                        <div className="footer-brand-info">
                            <h3 className="footer-brand-title">
                                කුඩාඔය අසරණ සරණ සමිතිය
                            </h3>
                            <span className="footer-slogan-pill">
                                සත හට සෙත...
                            </span>
                        </div>
                    </div>

                    <p className="footer-desc">
                        සමාජයේ අසරණ අයට සහන සැලසීම සහ ප්‍රජාව සංවර්ධනය කිරීම අපගේ ප්‍රධාන අරමුණයි.
                    </p>
                </div>

                {/* Center Quick Links Column */}
                <div className="footer-links-col">
                    <h4 className="footer-col-heading">QUICK LINKS</h4>
                    <ul className="footer-links-list">
                        {quickLinks.map((link) => (
                            <li key={link.href}>
                                <a
                                    href={link.href}
                                    className="footer-link"
                                    onClick={(e) => handleFooterNav(e, link.href)}
                                >
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Right Contact Column */}
                <div className="footer-contact-col">
                    <h4 className="footer-col-heading">CONTACT</h4>
                    <div className="footer-contact-list">
                        <p className="footer-contact-line">
                            ආලෝක මාවත, කුඩාඔය, ශ්‍රී ලංකාව
                        </p>
                        <p className="footer-contact-line">
                            +94 77 123 4567 • +94 34 223 4567
                        </p>
                        <a
                            href="mailto:info@kudaoyaasarana.lk"
                            className="footer-email-link"
                        >
                            info@kudaoyaasarana.lk
                        </a>
                        <a
                            href="mailto:support@kudaoya.org"
                            className="footer-email-link"
                        >
                            support@kudaoya.org
                        </a>
                    </div>
                </div>
            </div>

            {/* Bottom Copyright Bar */}
            <div className="footer-bottom-bar">
                <div className="footer-bottom-inner">
                    <p className="footer-bottom-text">
                        © 2026 කුඩාඔය අසරණ සරණ සමිතිය. සියලුම හිමිකම් ඇවිරිණි.
                    </p>
                    <p className="footer-bottom-text">
                        Development by{' '}
                        <a
                            href="https://yoshitharathnayake.netlify.app/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="footer-dev-name"
                        >
                            Yoshitha Udayanga
                        </a>
                    </p>
                    <p className="footer-bottom-text">
                        පිළිමතලාව • ශ්‍රී ලංකාව
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
