import { HandHeart, HeartHandshake, TrendingUp, ShieldCheck } from 'lucide-react';
import aboutImg from '../assets/about-img.png';
import { useData } from '../context/DataContext';
import '../styles/About.css';

const valuesData = [
    {
        icon: <HandHeart size={20} strokeWidth={2} aria-hidden="true" />,
        iconVariant: 'about-feature-icon--brown',
        title: 'සහයෝගය',
        text: 'එකිනෙකාට උදව් කිරීම',
    },
    {
        icon: <HeartHandshake size={20} strokeWidth={2} aria-hidden="true" />,
        iconVariant: 'about-feature-icon--rose',
        title: 'සේවාව',
        text: 'ප්‍රජාවට කැප වීම',
    },
    {
        icon: <TrendingUp size={20} strokeWidth={2} aria-hidden="true" />,
        iconVariant: 'about-feature-icon--yellow',
        title: 'සංවර්ධනය',
        text: 'අඛණ්ඩ තිරසාර වර්ධනය',
    },
    {
        icon: <ShieldCheck size={20} strokeWidth={2} aria-hidden="true" />,
        iconVariant: 'about-feature-icon--dark-brown',
        title: 'විශ්වාසය',
        text: 'විනිවිදභාවයෙන් යුත් සේවය',
    },
];

const About = () => {
    const { siteData } = useData();
    const aboutData = siteData?.about || {};

    return (
        <section id="about" className="about-section">
            <div className="about-container">
                <div className="about-image-col">
                    <div className="about-image-frame">
                        <img
                            src={aboutImg}
                            alt="Kudaoya Community Support"
                            className="about-image"
                        />
                    </div>
                </div>

                <div className="about-content-col about-content">
                    <p className="about-eyebrow">
                        {aboutData.eyebrow || 'OUR STORY & VISION'} • අපගේ ඉතිහාසය
                    </p>

                    <h2 className="about-heading">
                        {aboutData.titleLine1 || 'අපගේ'}{' '}
                        {aboutData.titleAccent || 'අරමුණ සහ ඉතිහාසය'}
                    </h2>

                    <p className="about-intro">
                        {aboutData.desc1 ||
                            'කුඩාඔය අසරණ සරණ සමිතිය 1991 වසරේදී ප්‍රදේශවාසී ගම්වාසීන්ගේ සහයෝගයෙන් ආරම්භ කරන ලද නොමැකෙන සමාජ සත්කාරක සංවිධානයකි.'}
                    </p>

                    <div className="about-mission-box">
                        <h3 className="about-mission-title">
                            අපගේ ප්‍රධාන මෙහෙවර
                        </h3>
                        <p className="about-mission-body">
                            {aboutData.desc2 ||
                                'ග්‍රාමීය මට්ටමින් අසරණ වූ පවුල්වලට, වැඩිහිටියන්ට සහ පාසල් දරුවන්ට මූල්‍යමය හා ද්‍රව්‍යමය අතින් සහාය වීම අපගේ මූලික යුතුකමයි.'}
                        </p>
                    </div>

                    <div className="about-features-grid">
                        {valuesData.map((value) => (
                            <div key={value.title} className="about-feature-card">
                                <span className={`about-feature-icon ${value.iconVariant}`}>
                                    {value.icon}
                                </span>
                                <span className="about-feature-text">
                                    <span className="about-feature-title">
                                        {value.title}
                                    </span>
                                    <span className="about-feature-sub">
                                        {value.text}
                                    </span>
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
