import { useState, useEffect } from 'react';
import {
    ChevronLeft, ChevronRight, FolderKanban, HandHeart
} from 'lucide-react';
import {
    FiArrowLeft,
    FiArrowRight,
    FiCalendar,
    FiCheckCircle,
    FiFolder,
    FiHeart,
    FiMapPin,
    FiX,
} from 'react-icons/fi';
import { useData } from '../context/DataContext';
import '../styles/Projects.css';

const categoryLabels = {
    Education: 'අධ්‍යාපන',
    Health: 'සෞඛ්‍ය',
    Community: 'ප්‍රජා',
};

const Projects = () => {
    const { siteData } = useData();
    const projectData = siteData?.projects || [];
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [modalIndex, setModalIndex] = useState(null);

    const total = projectData.length;
    const safeIndex = total > 0 ? activeIndex % total : 0;
    const activeProject = projectData[safeIndex];
    const modalProject = modalIndex !== null ? projectData[modalIndex] : null;

    /* Auto-play every 4.5 seconds (pause on hover or when modal is open) */
    useEffect(() => {
        if (isPaused || modalProject || total <= 1) return undefined;

        const timer = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % total);
        }, 4500);

        return () => clearInterval(timer);
    }, [isPaused, modalProject, total]);

    /* Lock body scroll when modal is open */
    useEffect(() => {
        document.body.style.overflow = modalProject ? 'hidden' : '';
        return () => {
            document.body.style.overflow = '';
        };
    }, [modalProject]);

    /* Keyboard navigation inside modal */
    useEffect(() => {
        if (modalIndex === null || total === 0) return undefined;

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                setModalIndex(null);
            } else if (event.key === 'ArrowLeft') {
                setModalIndex((prev) => (prev - 1 + total) % total);
            } else if (event.key === 'ArrowRight') {
                setModalIndex((prev) => (prev + 1) % total);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [modalIndex, total]);

    const handlePrev = () => {
        if (total === 0) return;
        setActiveIndex((prev) => (prev - 1 + total) % total);
    };

    const handleNext = () => {
        if (total === 0) return;
        setActiveIndex((prev) => (prev + 1) % total);
    };

    const handleModalPrev = () => {
        if (total === 0) return;
        setModalIndex((prev) => (prev - 1 + total) % total);
    };

    const handleModalNext = () => {
        if (total === 0) return;
        setModalIndex((prev) => (prev + 1) % total);
    };

    const handleSupportClick = () => {
        setModalIndex(null);
        setTimeout(() => {
            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
    };

    if (!activeProject) {
        return null;
    }

    const displayCategory = categoryLabels[activeProject.category] || activeProject.category;
    const modalCategory = modalProject
        ? categoryLabels[modalProject.category] || modalProject.category
        : '';

    const visibleThumbnails = Array.from({ length: Math.min(3, total) }, (_, offset) => {
        const idx = (safeIndex + offset) % total;
        return { project: projectData[idx], idx, isActive: offset === 0 };
    });

    return (
        <section
            id="projects"
            className="projects-section"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            {/* Dynamic Full-Bleed Background */}
            {projectData.map((project, index) => (
                <img
                    key={project.id}
                    src={project.mainImg}
                    alt={project.title}
                    aria-hidden={index !== safeIndex}
                    className={`projects-bg-img ${index === safeIndex ? 'is-active' : ''}`}
                />
            ))}

            {/* Dark Gradient Overlay */}
            <div className="projects-bg-overlay" aria-hidden="true" />

            {/* Left Active Project Content */}
            <div key={activeProject.id} className="projects-content">
                <div className="projects-badges-row">
                    <span className="projects-eyebrow-pill">
                        <FolderKanban size={14} strokeWidth={2} aria-hidden="true" />
                        අපගේ ව්‍යාපෘති
                    </span>

                    <span className="projects-category-pill">
                        {displayCategory}
                    </span>

                    <span className="projects-date-pill">
                        {activeProject.date}
                    </span>
                </div>

                <h2 className="projects-heading">
                    {activeProject.title}
                </h2>

                <p className="projects-desc">
                    {activeProject.shortDesc || activeProject.description}
                </p>
            </div>

            {/* Bottom Bar */}
            <div className="projects-bottom-bar">
                <div className="projects-cta-group">
                    <button
                        type="button"
                        className="projects-btn-primary"
                        onClick={() => setModalIndex(safeIndex)}
                    >
                        <span>විස්තර බලන්න →</span>
                    </button>

                    <a href="#contact" className="projects-btn-secondary">
                        <HandHeart size={16} strokeWidth={2} aria-hidden="true" />
                        <span>දායක වන්න</span>
                    </a>
                </div>

                <div className="projects-dock">
                    <div className="projects-dock-controls">
                        <button
                            type="button"
                            onClick={handlePrev}
                            aria-label="Previous project"
                            className="projects-dock-btn"
                        >
                            <ChevronLeft size={16} strokeWidth={2.5} aria-hidden="true" />
                        </button>
                        <button
                            type="button"
                            onClick={handleNext}
                            aria-label="Next project"
                            className="projects-dock-btn"
                        >
                            <ChevronRight size={16} strokeWidth={2.5} aria-hidden="true" />
                        </button>
                    </div>

                    <div className="projects-thumbs">
                        {visibleThumbnails.map(({ project, idx, isActive }) => (
                            <button
                                key={project.id}
                                type="button"
                                onClick={() => setActiveIndex(idx)}
                                aria-label={`Show project: ${project.title}`}
                                className={`projects-thumb-btn ${
                                    isActive ? 'is-active' : ''
                                }`}
                            >
                                <img
                                    src={project.mainImg}
                                    alt={project.title}
                                    className="projects-thumb-img"
                                    loading="lazy"
                                />
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Redesigned Project Details Modal */}
            {modalProject && (
                <div
                    className="fixed inset-0 z-50 flex flex-col items-center justify-start overflow-y-auto bg-black/85 p-4 text-left backdrop-blur-sm sm:p-6"
                    onClick={() => setModalIndex(null)}
                    role="dialog"
                    aria-modal="true"
                    aria-label={modalProject.title}
                >
                    <div className="my-auto flex w-full max-w-4xl flex-col items-center">
                        {/* Top Quick-Switch Project Pills */}
                        <div
                            className="mb-3 flex max-w-4xl flex-wrap items-center justify-center gap-2 sm:mb-4"
                            onClick={(event) => event.stopPropagation()}
                        >
                            {projectData.map((project, idx) => (
                                <button
                                    key={project.id}
                                    type="button"
                                    onClick={() => setModalIndex(idx)}
                                    className={`font-sinhala cursor-pointer rounded-full px-3.5 py-1.5 text-xs transition ${
                                        idx === modalIndex
                                            ? 'border-0 bg-[#FFD600] font-bold text-black'
                                            : 'border border-white/15 bg-white/10 font-medium text-neutral-200 hover:bg-white/20'
                                    }`}
                                >
                                    {String(idx + 1).padStart(2, '0')} • {categoryLabels[project.category] || project.category}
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
                                className="absolute inset-x-0 top-0 z-20 h-1 bg-gradient-to-r from-[#FFD600] via-[#BE123C] to-[#7C2D12]"
                                aria-hidden="true"
                            />

                            {/* Left Dark Visual Panel */}
                            <div className="relative flex min-h-[260px] flex-col justify-between overflow-hidden bg-[#0E0D0B] p-6 text-white md:col-span-5">
                                <img
                                    src={modalProject.mainImg}
                                    alt={modalProject.title}
                                    className="absolute inset-0 h-full w-full object-cover opacity-55"
                                />
                                <div
                                    className="absolute inset-0 bg-gradient-to-t from-[#0E0D0B] via-[#0E0D0B]/55 to-[#0E0D0B]/30"
                                    aria-hidden="true"
                                />

                                <div className="relative z-10 flex items-center justify-between gap-2">
                                    <span className="rounded-full bg-[#FFD600] px-3 py-1 text-xs font-bold text-black">
                                        {String(modalIndex + 1).padStart(2, '0')}
                                    </span>
                                    <span className="font-sinhala rounded-full border border-white/20 bg-black/60 px-3 py-1 text-[11px] font-medium text-white">
                                        {modalCategory}
                                    </span>
                                </div>

                                <div className="relative z-10 space-y-3 pt-16">
                                    <h3 className="font-heading m-0 text-2xl font-bold leading-tight text-white">
                                        {modalProject.title}
                                    </h3>

                                    <div className="space-y-1.5 text-xs text-neutral-200">
                                        <div className="flex items-center gap-2">
                                            <FiCalendar className="shrink-0 text-[#FFD600]" aria-hidden="true" />
                                            <span className="font-sinhala">{modalProject.date}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <FiMapPin className="shrink-0 text-[#FFD600]" aria-hidden="true" />
                                            <span className="font-sinhala">{modalProject.location}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Right Light Details Panel */}
                            <div className="flex min-h-0 flex-col bg-[#FFFCF7] text-neutral-900 md:col-span-7 md:max-h-[calc(100vh-8rem)]">
                                {/* Scrollable Body */}
                                <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6 md:overflow-y-auto">
                                    <div className="flex shrink-0 items-center justify-between gap-3">
                                        <div className="flex items-center gap-2.5">
                                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FCE7F3] text-[#BE123C]">
                                                <FiFolder size={16} aria-hidden="true" />
                                            </span>
                                            <span className="font-sinhala text-xs font-bold uppercase tracking-wider text-[#7C2D12]">
                                                PROJECT DETAILS • ව්‍යාපෘති විස්තර
                                            </span>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => setModalIndex(null)}
                                            aria-label="Close project modal"
                                            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-neutral-300 bg-[#F5EFE6] text-neutral-800 transition hover:bg-[#E7DDD0]"
                                        >
                                            <FiX size={18} aria-hidden="true" />
                                        </button>
                                    </div>

                                    <div className="rounded-2xl border border-[#E5D7C3] border-l-4 border-l-[#BE123C] bg-[#F7EFE3] p-4 sm:p-5">
                                        <p className="font-sinhala m-0 text-sm font-medium leading-relaxed text-neutral-800 sm:text-[15px]">
                                            {modalProject.desc}
                                        </p>
                                    </div>

                                    {modalProject.features?.length > 0 && (
                                        <div className="space-y-2.5">
                                            <h4 className="font-heading m-0 text-base font-bold text-neutral-900">
                                                ප්‍රධාන තොරතුරු
                                            </h4>
                                            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                                                {modalProject.features.map((feat, idx) => (
                                                    <div
                                                        key={idx}
                                                        className="flex items-start gap-2.5 rounded-xl border border-[#E5D7C3] bg-white p-3.5"
                                                    >
                                                        <FiCheckCircle
                                                            size={16}
                                                            className="mt-0.5 shrink-0 text-[#7C2D12]"
                                                            aria-hidden="true"
                                                        />
                                                        <div className="min-w-0">
                                                            <p className="font-sinhala m-0 text-xs font-bold text-neutral-900">
                                                                {feat.h}
                                                            </p>
                                                            <p className="font-sinhala m-0 mt-0.5 text-xs text-neutral-600">
                                                                {feat.p}
                                                            </p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {modalProject.gallery?.length > 0 && (
                                        <div className="space-y-2.5">
                                            <h4 className="font-heading m-0 text-base font-bold text-neutral-900">
                                                ව්‍යාපෘති ගැලරිය
                                            </h4>
                                            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                                                {modalProject.gallery.map((imgUrl, idx) => (
                                                    <div
                                                        key={idx}
                                                        className="aspect-[4/3] overflow-hidden rounded-xl border border-[#E5D7C3] bg-neutral-100"
                                                    >
                                                        <img
                                                            src={imgUrl}
                                                            alt={`${modalProject.title} gallery ${idx + 1}`}
                                                            className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                                                            loading="lazy"
                                                        />
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Pinned Bottom Navigation & CTA Bar */}
                                <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-neutral-200 bg-[#FFFCF7] px-5 py-3.5 sm:px-6 sm:py-4">
                                    <div className="flex items-center gap-2.5">
                                        <button
                                            type="button"
                                            onClick={handleModalPrev}
                                            className="font-sinhala flex cursor-pointer items-center gap-1.5 rounded-full border border-neutral-300 bg-[#F5EFE6] px-3.5 py-2 text-xs font-semibold text-neutral-900 transition hover:bg-[#E7DDD0] sm:px-4"
                                        >
                                            <FiArrowLeft size={14} aria-hidden="true" />
                                            පෙර
                                        </button>
                                        <span className="whitespace-nowrap text-xs font-bold text-[#7C2D12]">
                                            {String(modalIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                                        </span>
                                        <button
                                            type="button"
                                            onClick={handleModalNext}
                                            className="font-sinhala flex cursor-pointer items-center gap-1.5 rounded-full border border-neutral-300 bg-[#F5EFE6] px-3.5 py-2 text-xs font-semibold text-neutral-900 transition hover:bg-[#E7DDD0] sm:px-4"
                                        >
                                            ඊළඟ
                                            <FiArrowRight size={14} aria-hidden="true" />
                                        </button>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={handleSupportClick}
                                        className="font-sinhala flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-neutral-900 bg-[#FFD600] px-4 py-2 text-xs font-bold text-black transition hover:bg-yellow-300 sm:px-5 sm:py-2.5"
                                    >
                                        <FiHeart size={14} aria-hidden="true" />
                                        දායක වන්න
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

export default Projects;
