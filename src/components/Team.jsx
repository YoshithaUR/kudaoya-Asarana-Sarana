import { useState, useEffect } from 'react';
import { Award, Phone } from 'lucide-react';
import {
    FiArrowLeft,
    FiArrowRight,
    FiAward,
    FiCheckCircle,
    FiMail,
    FiMessageSquare,
    FiPhone,
    FiUserCheck,
    FiX,
} from 'react-icons/fi';
import { FaQuoteLeft } from 'react-icons/fa6';
import { useData } from '../context/DataContext';
import { communityMemberImages } from '../assets/image';
import '../styles/Team.css';

const Team = () => {
    const { siteData } = useData();
    const existingTeam = siteData?.team || [];
    const [activeIndex, setActiveIndex] = useState(null);

    const findMember = (id) => existingTeam.find((m) => m.id === id) || {};

    const members = [
        {
            index: '01',
            accent: '#5C2C16',
            name: 'ගරු අනුශාසකතුමා',
            role: 'අනුශාසක • උපදේශක මණ්ඩලය',
            quote: 'සමිතියේ උතුම් ප්‍රජා සත්කාරක මෙහෙවර නිවැරදි මගපෙන්වීම හා ආශිර්වාදය තුළින් ගම්වාසී සැමගේ යහපත උදෙසා අඛණ්ඩව ඉදිරියට ගෙන යාම අපගේ අපේක්ෂාවයි.',
            type: 'photo',
            img: communityMemberImages.anushasaka,
            phone: '+94 77 123 4567',
            responsibilities: [
                'සමිතියේ සියලුම සමාජ සත්කාරක වැඩසටහන් සඳහා ආශිර්වාදය හා උපදේශන මගපෙන්වීම ලබා දීම.',
                'ග්‍රාමීය සමගිය හා සදාචාරාත්මක වටිනාකම් ආරක්ෂා කරමින් ඉදිරි දැක්ම සකස් කිරීම.',
                'විශේෂ ප්‍රජා තීරණවලදී උපදේශක මණ්ඩලය හරහා නිවැරදි මාර්ගෝපදේශ සැපයීම.',
            ],
        },
        {
            index: '02',
            accent: '#BE123C',
            name: 'සුනිල් විජයානන්ද',
            role: 'සභාපති • විධායක කමිටුව',
            quote: '1991 දී මා ආරම්භ කළ මෙම අසරණ සරණ සමිතිය, ‘සතහට සෙත’ තේමාව ඔස්සේ එදා සිට අද දක්වා විශාල සේවාවක් ඉටු කර ඇත. ප්‍රදේශවාසී ජනතාවට සෙත සැලසීම මාගේ එකම අරමුණයි.',
            type: 'photo',
            img: findMember(1).img,
            phone: findMember(1).phone || '+94 77 123 4567',
            responsibilities: [
                'සමිතියේ සමස්ත ක්‍රියාකාරකම් සහ විධායක කමිටු රැස්වීම් සඳහා නායකත්වය ලබා දීම.',
                'ප්‍රදේශවාසීන්ගේ අවශ්‍යතා හඳුනාගෙන වාර්ෂික ප්‍රජා ව්‍යාපෘති සැලසුම් කිරීම.',
                'බාහිර ආයතන හා දානපතියන් සමඟ සම්බන්ධීකරණ කටයුතු මෙහෙයවීම.',
            ],
        },
        {
            index: '03',
            accent: '#5C2C16',
            name: 'අරුණ වික්‍රමරත්න',
            role: 'උප සභාපති • විධායක කමිටුව',
            quote: 'ප්‍රදේශයේ සියලු ජනතාවගේ සුභසාධනය උදෙසා එක්ව කටයුතු කිරීම අපගේ ප්‍රධාන වගකීමයි.',
            type: 'photo',
            img: findMember(2).img,
            phone: findMember(2).phone || '+94 77 234 5678',
            responsibilities: [
                'සභාපතිතුමාගේ නොමැති අවස්ථාවලදී සමිතියේ කටයුතු සම්බන්ධීකරණය හා මෙහෙයවීම.',
                'ප්‍රජා ශ්‍රමදාන හා සෞඛ්‍ය සායන වැඩසටහන් සංවිධානය කිරීමට සහාය වීම.',
                'සාමාජිකයන් අතර සහයෝගීතාවය හා කණ්ඩායම් හැඟීම වර්ධනය කිරීම.',
            ],
        },
        {
            index: '04',
            accent: '#BE123C',
            name: 'තිලකා කුලසූරිය',
            role: 'ලේකම් • විධායක කමිටුව',
            quote: 'කුඩාඔය අසරණ සරණ සමිතිය කරනුලබන මහා ප්‍රජා සත්කාරයට මාගේ උපරිමයෙන් සහය දැක්වීම ඒකායන අරමුණයි.',
            type: 'photo',
            img: findMember(3).img,
            phone: findMember(3).phone || '+94 77 345 6789',
            responsibilities: [
                'සමිතියේ සියලුම නිල ලේඛන, රැස්වීම් වාර්තා සහ සාමාජික තොරතුරු යාවත්කාලීනව තබා ගැනීම.',
                'ලිපි ගනුදෙනු, නිවේදන සහ වාර්ෂික මහා සභා කටයුතු ක්‍රමවත්ව සංවිධානය කිරීම.',
                'නව සාමාජික අයදුම්පත් භාර ගැනීම සහ අනුමත කිරීම් සම්බන්ධීකරණය කිරීම.',
            ],
        },
        {
            index: '05',
            accent: '#5C2C16',
            name: 'අජිත් ජයසූරිය',
            role: 'උප ලේකම් • විධායක කමිටුව',
            quote: 'අනාගත පරපුර උදෙසා යහපත් පරිසරයක් සහ අනාගතයක් ගොඩනැගීමට කැපවෙමු.',
            type: 'photo',
            img: findMember(4).img,
            phone: findMember(4).phone || '+94 77 456 7890',
            responsibilities: [
                'ලේකම් කාර්යාලයේ දෛනික කටයුතු සහ වාර්තා සකස් කිරීමට සක්‍රීයව සහාය වීම.',
                'ළමා සමාජය සහ තරුණ ප්‍රජා වැඩසටහන් සම්බන්ධීකරණය කිරීම.',
                'ව්‍යාපෘතිවල ප්‍රගති වාර්තා හා සන්නිවේදන කටයුතු පවත්වාගෙන යාම.',
            ],
        },
        {
            index: '06',
            accent: '#BE123C',
            name: 'කරුනාතිලක හෙට්ටිආරච්චි',
            role: 'ගරු භාණ්ඩාගාරික • විධායක කමිටුව',
            quote: 'විශ්වාසය හා විනිවිදභාවය අප පදනමේ ප්‍රධාන ශක්තියයි. සමිතියෙන් ගන්නා යහපත් තීරණ අනුව මුදල් වියපැහැදම් කිරීම හා සමිතියේ මුදල් ආරක්ෂා කිරීම මාගේ ඒකායන අරමුණයි.',
            type: 'photo',
            img: communityMemberImages.karunathilaka,
            phone: findMember(5).phone || '+94 77 567 8901',
            responsibilities: [
                'සමිතියේ සියලුම අරමුදල්, ආදායම් සහ වියදම් පූර්ණ විනිවිදභාවයෙන් කළමනාකරණය කිරීම.',
                'වාර්ෂික ගිණුම් වාර්තා සකස් කර විධායක කමිටුවට හා මහා සභාවට ඉදිරිපත් කිරීම.',
                'අධ්‍යාපන ශිෂ්‍යත්ව හා අවමංගල්‍ය ආධාර ගෙවීම් නිසි පරිදි අධීක්ෂණය කිරීම.',
            ],
        },
    ];

    const totalMembers = members.length;
    const activeMember = activeIndex !== null ? members[activeIndex] : null;

    useEffect(() => {
        document.body.style.overflow = activeMember ? 'hidden' : '';
        return () => {
            document.body.style.overflow = '';
        };
    }, [activeMember]);

    useEffect(() => {
        if (activeIndex === null) return undefined;

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                setActiveIndex(null);
            } else if (event.key === 'ArrowLeft') {
                setActiveIndex((prev) => (prev - 1 + totalMembers) % totalMembers);
            } else if (event.key === 'ArrowRight') {
                setActiveIndex((prev) => (prev + 1) % totalMembers);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [activeIndex, totalMembers]);

    const handlePrev = () => {
        setActiveIndex((prev) => (prev - 1 + totalMembers) % totalMembers);
    };

    const handleNext = () => {
        setActiveIndex((prev) => (prev + 1) % totalMembers);
    };

    const handleContactClick = () => {
        setActiveIndex(null);
        setTimeout(() => {
            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
    };

    const renderAvatar = (member, placeholderClass, imgClass) => {
        if (member.type === 'photo' && member.img) {
            return (
                <img
                    src={member.img}
                    alt={member.name}
                    className={imgClass}
                    loading="lazy"
                />
            );
        }

        if (member.type === 'icon') {
            return (
                <div className={placeholderClass} aria-label={member.name}>
                    <Award size={48} strokeWidth={1.75} aria-hidden="true" />
                </div>
            );
        }

        return (
            <div className={placeholderClass} aria-label={`Initials for ${member.name}`}>
                {member.initials || 'KH'}
            </div>
        );
    };

    const renderModalAvatar = (member) => {
        if (member.type === 'photo' && member.img) {
            return (
                <img
                    src={member.img}
                    alt={member.name}
                    className="h-full w-full rounded-full object-cover"
                />
            );
        }

        if (member.type === 'icon') {
            return <FiAward className="h-14 w-14 text-[#7C2D12]" aria-hidden="true" />;
        }

        return (
            <span className="font-heading text-4xl font-bold text-[#7C2D12]">
                {member.initials || 'KH'}
            </span>
        );
    };

    return (
        <section id="team" className="team-section">
            <div className="team-container">
                <header className="team-header">
                    <p className="team-eyebrow">
                        COMMUNITY LEADERS • අපගේ නායකත්වය
                    </p>
                    <h2 className="team-heading">
                        අපගේ කණ්ඩායම
                    </h2>
                    <p className="team-subtext">
                        අපගේ සියලුම ව්‍යාපෘති පිටුපස සිටින ශක්තිය මේ කැපවූ නායකයින් හා සමාජිකයින් බව ආඩම්බරයෙන් සිහිපත් කරමු.
                    </p>
                </header>

                <div className="team-grid">
                    {members.map((member, idx) => (
                        <article
                            key={member.index}
                            className="team-card"
                            style={{ '--accent': member.accent }}
                            onClick={() => setActiveIndex(idx)}
                        >
                            <div className="team-avatar-ring">
                                {renderAvatar(member, 'team-avatar-placeholder', 'team-avatar-img')}
                            </div>

                            <div className="team-card-body">
                                <h3 className="team-card-name">{member.name}</h3>
                                <p className="team-card-role">{member.role}</p>
                                <p className="team-card-quote">“{member.quote}”</p>
                            </div>

                            <div className="team-card-bar">
                                <a
                                    href={`tel:${(member.phone || '+94771234567').replace(/\s+/g, '')}`}
                                    className="team-card-icon-link"
                                    aria-label={`Call ${member.name}`}
                                    onClick={(event) => event.stopPropagation()}
                                    style={{ gap: '0.45rem', textDecoration: 'none', fontWeight: 600 }}
                                >
                                    <Phone size={14} strokeWidth={2} aria-hidden="true" />
                                    <span>{member.phone || '+94 77 123 4567'}</span>
                                </a>
                                <span className="team-card-index">{member.index}</span>
                            </div>
                        </article>
                    ))}
                </div>
            </div>

            {/* Redesigned Team Member Popup Modal */}
            {activeMember && (
                <div
                    className="fixed inset-0 z-50 flex flex-col items-center justify-start overflow-y-auto bg-black/85 p-4 backdrop-blur-sm sm:p-6"
                    onClick={() => setActiveIndex(null)}
                    role="dialog"
                    aria-modal="true"
                    aria-label={activeMember.name}
                >
                    <div className="my-auto flex w-full max-w-4xl flex-col items-center">
                    {/* Top Member Switcher Pills */}
                    <div
                        className="mb-3 flex max-w-4xl flex-wrap items-center justify-center gap-2 sm:mb-4"
                        onClick={(event) => event.stopPropagation()}
                    >
                        {members.map((member, idx) => (
                            <button
                                key={member.index}
                                type="button"
                                onClick={() => setActiveIndex(idx)}
                                className={`font-sinhala cursor-pointer rounded-full px-3.5 py-1.5 text-xs transition ${
                                    idx === activeIndex
                                        ? 'border-0 bg-[#FFD600] font-bold text-black'
                                        : 'border border-white/15 bg-white/10 font-medium text-neutral-200 hover:bg-white/20'
                                }`}
                            >
                                {member.index} • {member.name}
                            </button>
                        ))}
                    </div>

                    {/* Main Modal Card */}
                    <div
                        className="relative grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-3xl border-2 border-[#FFD600] shadow-2xl md:max-h-[calc(100vh-8rem)] md:grid-cols-12"
                        onClick={(event) => event.stopPropagation()}
                    >
                        {/* Top Accent Gradient Strip */}
                        <div
                            className="absolute inset-x-0 top-0 z-10 h-1 bg-gradient-to-r from-[#FFD600] via-[#BE123C] to-[#7C2D12]"
                            aria-hidden="true"
                        />

                        {/* Left Dark Profile Panel */}
                        <div className="flex flex-col items-center justify-between gap-4 bg-[#0E0D0B] p-5 text-center text-white sm:p-7 md:col-span-5 md:overflow-y-auto">
                            <div className="flex w-full items-center justify-between gap-2">
                                <span className="rounded-full bg-[#FFD600] px-3 py-1 text-xs font-bold text-black">
                                    {activeMember.index}
                                </span>
                                <span className="font-sinhala rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-medium text-neutral-200">
                                    1991 සිට ප්‍රජා සේවයේ
                                </span>
                            </div>

                            <div className="my-1 flex h-32 w-32 shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-[#FFD600] bg-[#F5EFE6] p-1 sm:h-36 sm:w-36">
                                {renderModalAvatar(activeMember)}
                            </div>

                            <div className="space-y-1.5">
                                <span className="font-sinhala inline-block rounded-full bg-[#FFD600] px-3.5 py-1 text-xs font-bold text-black">
                                    {activeMember.role}
                                </span>
                                <h3 className="font-heading m-0 text-2xl font-bold text-white">
                                    {activeMember.name}
                                </h3>
                                <p className="font-sinhala m-0 text-xs text-neutral-300">
                                    කුඩාඔය අසරණ සරණ සමිතිය • පිළිමතලාව
                                </p>
                            </div>

                            <div className="flex w-full flex-wrap items-center justify-center gap-2 border-t border-white/10 pt-3">
                                <a
                                    href={`tel:${(activeMember.phone || '+94771234567').replace(/\s+/g, '')}`}
                                    className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white no-underline transition hover:bg-white/20"
                                >
                                    <FiPhone size={13} aria-hidden="true" />
                                    {activeMember.phone || '+94 77 123 4567'}
                                </a>
                                <button
                                    type="button"
                                    onClick={handleContactClick}
                                    className="font-sinhala flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-white/20"
                                >
                                    <FiMail size={13} aria-hidden="true" />
                                    විද්‍යුත් තැපෑල
                                </button>
                            </div>
                        </div>

                        {/* Right Light Details Panel */}
                        <div className="flex min-h-0 flex-col bg-[#FFFCF7] text-neutral-900 md:col-span-7 md:max-h-[calc(100vh-8rem)]">
                            {/* Scrollable Body */}
                            <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6 md:overflow-y-auto">
                                <div className="flex shrink-0 items-center justify-between gap-3">
                                    <div className="flex items-center gap-2.5">
                                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FCE7F3] text-[#BE123C]">
                                            <FiUserCheck size={16} aria-hidden="true" />
                                        </span>
                                        <span className="font-sinhala text-xs font-bold uppercase tracking-wider text-[#7C2D12]">
                                            LEADERSHIP PROFILE • නායකත්ව පැතිකඩ
                                        </span>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => setActiveIndex(null)}
                                        aria-label="Close modal"
                                        className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-neutral-300 bg-[#F5EFE6] text-neutral-800 transition hover:bg-[#E7DDD0]"
                                    >
                                        <FiX size={18} aria-hidden="true" />
                                    </button>
                                </div>

                                <div className="space-y-2 rounded-2xl border border-[#E5D7C3] bg-[#F7EFE3] p-4 sm:p-5">
                                    <FaQuoteLeft className="text-lg text-[#BE123C]" aria-hidden="true" />
                                    <p className="font-sinhala m-0 text-sm font-medium leading-relaxed text-neutral-800 sm:text-[15px]">
                                        {activeMember.quote}
                                    </p>
                                </div>

                                <div className="space-y-2.5">
                                    <h4 className="font-heading m-0 text-base font-bold text-neutral-900">
                                        ප්‍රධාන වගකීම් හා දායකත්වය
                                    </h4>
                                    <div className="space-y-2">
                                        {activeMember.responsibilities.map((item, idx) => (
                                            <div
                                                key={idx}
                                                className="font-sinhala flex items-start gap-3 rounded-xl border border-[#E5D7C3] bg-white px-4 py-2.5 text-xs text-neutral-700 sm:text-sm"
                                            >
                                                <FiCheckCircle
                                                    size={16}
                                                    className="mt-0.5 shrink-0 text-[#7C2D12]"
                                                    aria-hidden="true"
                                                />
                                                <span>{item}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Pinned Bottom Navigation Bar */}
                            <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-neutral-200 bg-[#FFFCF7] px-5 py-3.5 sm:px-6 sm:py-4">
                                <div className="flex items-center gap-2.5 sm:gap-3">
                                    <button
                                        type="button"
                                        onClick={handlePrev}
                                        className="font-sinhala flex cursor-pointer items-center gap-1.5 rounded-full border border-neutral-300 bg-[#F5EFE6] px-3.5 py-2 text-xs font-semibold text-neutral-900 transition hover:bg-[#E7DDD0] sm:px-4"
                                    >
                                        <FiArrowLeft size={14} aria-hidden="true" />
                                        පෙර
                                    </button>
                                    <span className="whitespace-nowrap text-xs font-bold text-[#7C2D12]">
                                        {String(activeIndex + 1).padStart(2, '0')} / {String(totalMembers).padStart(2, '0')}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={handleNext}
                                        className="font-sinhala flex cursor-pointer items-center gap-1.5 rounded-full border border-neutral-300 bg-[#F5EFE6] px-3.5 py-2 text-xs font-semibold text-neutral-900 transition hover:bg-[#E7DDD0] sm:px-4"
                                    >
                                        ඊළඟ
                                        <FiArrowRight size={14} aria-hidden="true" />
                                    </button>
                                </div>

                                <button
                                    type="button"
                                    onClick={handleContactClick}
                                    className="font-sinhala flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-neutral-900 bg-[#FFD600] px-4 py-2 text-xs font-bold text-black transition hover:bg-yellow-300 sm:px-5 sm:py-2.5"
                                >
                                    <FiMessageSquare size={14} aria-hidden="true" />
                                    සම්බන්ධ වන්න
                                </button>
                            </div>
                        </div>
                    </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default Team;
