import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useData } from '../context/DataContext';
import '../styles/Team.css';

const roleStyles = {
    1: 'bg-[#FFD600] text-black border-black/40',
    2: 'bg-blue-100 text-blue-800 border-blue-200',
    3: 'bg-green-100 text-green-800 border-green-200',
    4: 'bg-red-100 text-red-800 border-red-200',
    5: 'bg-amber-100 text-amber-800 border-amber-200',
};

const Team = () => {
    const { siteData } = useData();
    const teamMembers = siteData?.team || [];
    const [activeMember, setActiveMember] = useState(null);

    useEffect(() => {
        document.body.style.overflow = activeMember ? 'hidden' : '';
        return () => {
            document.body.style.overflow = '';
        };
    }, [activeMember]);

    return (
        <section id="team" className="w-full bg-[#F0F7F4] px-4 py-16 sm:px-6 lg:px-12">
            <div className="mx-auto max-w-7xl space-y-10">
                <header>
                    <p className="mb-0 text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
                        COMMUNITY LEADERS • අපගේ නායකත්වය
                    </p>
                    <h2 className="font-sinhala mb-0 mt-1 text-3xl font-bold text-neutral-900 sm:text-4xl">
                        අපගේ කණ්ඩායම
                    </h2>
                    <p className="font-sinhala mb-0 mt-1.5 max-w-xl text-sm text-neutral-600">
                        අපගේ සියලුම ව්‍යාපෘති පිටුපස සිටින ශක්තිය මේ කැපවූ නායකයින් හා සමාජිකයින් බව ආඩම්බරයෙන් සිහිපත් කරමු.
                    </p>
                </header>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {teamMembers.map((member) => (
                        <article
                            key={member.id}
                            className={`flex cursor-pointer flex-col gap-4 rounded-2xl border border-neutral-200/90 bg-white p-6 shadow-xs transition-shadow hover:shadow-md ${
                                member.id === 5 ? 'lg:col-span-2' : ''
                            }`}
                            onClick={() => setActiveMember(member)}
                        >
                            <div className="flex items-center gap-3.5">
                                {member.id === 5 ? (
                                    <div
                                        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-[#0B1120] text-lg font-bold text-white"
                                        aria-label={`Initials for ${member.name}`}
                                    >
                                        KH
                                    </div>
                                ) : (
                                    <img
                                        src={member.img}
                                        alt={member.name}
                                        className="h-14 w-14 shrink-0 rounded-full border border-neutral-200 object-cover"
                                        loading="lazy"
                                    />
                                )}
                                <div className="min-w-0">
                                    <h3 className="font-sinhala mb-0 text-lg font-bold leading-snug text-neutral-900">
                                        {member.name}
                                    </h3>
                                    <span
                                        className={`font-sinhala mt-1 inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                                            roleStyles[member.id] || 'border-neutral-200 bg-neutral-100 text-neutral-700'
                                        }`}
                                    >
                                        {member.role}
                                    </span>
                                </div>
                            </div>
                            <p className="font-sinhala mb-0 text-sm leading-relaxed text-neutral-700">
                                “{member.quote}”
                            </p>
                        </article>
                    ))}
                </div>
            </div>

            <div
                className={`team-modal-overlay ${activeMember ? 'active' : ''}`}
                onClick={() => setActiveMember(null)}
            >
                <div
                    className="team-modal-content"
                    onClick={(event) => event.stopPropagation()}
                >
                    <button
                        className="team-modal-close"
                        onClick={() => setActiveMember(null)}
                        aria-label="Close modal"
                    >
                        <X size={24} />
                    </button>

                    {activeMember && (
                        <div className="team-modal-body">
                            <div className="team-modal-avatar-box">
                                <div className="team-modal-avatar-border" />
                                <img
                                    src={activeMember.img}
                                    alt={activeMember.name}
                                    className="team-modal-avatar"
                                />
                            </div>
                            <span className="team-modal-role">{activeMember.role}</span>
                            <h3 className="team-modal-name">{activeMember.name}</h3>
                            <div className="team-modal-divider" />
                            <p className="team-modal-quote">{activeMember.quote}</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Team;
