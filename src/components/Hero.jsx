import { useEffect, useState } from 'react';
import { FiUserPlus } from 'react-icons/fi';
import heroBg from '../assets/hero-bg.png';
import { slideImages } from '../assets/image';

const Hero = () => {
    const [{ currentIndex, prevIndex }, setSlide] = useState({
        currentIndex: 0,
        prevIndex: slideImages.length > 1 ? slideImages.length - 1 : 0,
    });

    useEffect(() => {
        if (!slideImages || slideImages.length < 2) return undefined;

        const timer = setInterval(() => {
            setSlide((prev) => ({
                prevIndex: prev.currentIndex,
                currentIndex: (prev.currentIndex + 1) % slideImages.length,
            }));
        }, 6500);

        return () => clearInterval(timer);
    }, []);

    const scrollToSection = (sectionId) => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    };

    const images = slideImages?.length > 0 ? slideImages : [heroBg];
    const ambientImage = images[prevIndex] || images[0];

    return (
        <section
            id="home"
            className="relative flex min-h-[600px] w-full items-center overflow-hidden bg-[#0B0B0B] text-white lg:min-h-[650px]"
        >
            {/* Ambient Background Layer (prevIndex) */}
            <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
                <img
                    key={`bg-${prevIndex}`}
                    src={ambientImage}
                    alt=""
                    className="animate-hero-bg-calm h-full w-full object-cover"
                />
            </div>
            <div
                className="absolute inset-0 z-10 bg-gradient-to-r from-[#0B0B0B]/65 via-[#0B0B0B]/45 to-[#0B0B0B]/15"
                aria-hidden="true"
            />

            {/* Right Curved Image Layer (currentIndex) */}
            <div
                className="absolute inset-y-0 right-0 z-20 hidden w-[48%] overflow-hidden lg:block"
                style={{ clipPath: 'url(#hero-concave-clip)' }}
                aria-hidden="true"
            >
                <img
                    key={`fg-${currentIndex}`}
                    src={images[currentIndex]}
                    alt=""
                    className="animate-hero-circle-calm h-full w-full object-cover"
                />
            </div>

            {/* SVG Clip Path Definition for Concave Left Curve */}
            <svg width="0" height="0" className="absolute" aria-hidden="true">
                <defs>
                    <clipPath id="hero-concave-clip" clipPathUnits="objectBoundingBox">
                        <path d="M0.16,0 Q-0.02,0.5 0.16,1 L1,1 L1,0 Z" />
                    </clipPath>
                </defs>
            </svg>

            {/* Curved Divider Strokes (Desktop) */}
            <svg
                className="pointer-events-none absolute inset-y-0 right-0 z-30 hidden h-full w-[48%] lg:block"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                fill="none"
                aria-hidden="true"
            >
                <path
                    d="M16 0 Q-2 50 16 100"
                    stroke="#FFD600"
                    strokeWidth="4"
                    vectorEffect="non-scaling-stroke"
                />
                <path
                    d="M18.5 0 Q0.5 50 18.5 100"
                    stroke="rgba(255,255,255,0.8)"
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                    vectorEffect="non-scaling-stroke"
                />
            </svg>

            {/* Left Content */}
            <div className="font-sinhala relative z-30 w-full max-w-2xl space-y-6 px-6 py-12 lg:px-12">
                <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-xs font-semibold text-neutral-900">
                    1991 සිට ප්‍රජා සේවයේ • පිළිමතලාව
                </div>

                <h1 className="font-heading m-0 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
                    කුඩාඔය අසරණ සරණා සමිතිය
                </h1>

                <p className="m-0 max-w-lg text-sm leading-relaxed text-neutral-200 sm:text-base">
                    නව ලොවක් කරා පියනගන අපගේ ගමනට ඔබත් එක්වන්න. සහයෝගය සහ සංවර්ධනය තුළින් ශක්තිමත් හෙටක් ගොඩනගමු.
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                    <button
                        type="button"
                        onClick={() => scrollToSection('membership')}
                        className="flex cursor-pointer items-center gap-2 rounded-full border-0 bg-[#FFD600] px-6 py-2.5 text-sm font-semibold text-black transition hover:bg-yellow-300"
                    >
                        <FiUserPlus size={16} aria-hidden="true" />
                        අප හා එක්වන්න
                    </button>
                    <button
                        type="button"
                        onClick={() => scrollToSection('projects')}
                        className="cursor-pointer rounded-full border-0 bg-white px-6 py-2.5 text-sm font-semibold text-black transition hover:bg-neutral-100"
                    >
                        ව්‍යාපෘති බලන්න
                    </button>
                </div>

                <div className="grid max-w-xl grid-cols-1 gap-3 pt-6 sm:grid-cols-3">
                    <div className="rounded-xl border border-white/15 bg-[#5C2C16]/90 p-4">
                        <span className="block text-2xl font-bold text-[#FFD600]">33+</span>
                        <span className="text-xs text-neutral-200">සේවා වසර (1991 සිට)</span>
                    </div>
                    <div className="rounded-xl border border-white/15 bg-[#7C2D12]/90 p-4">
                        <span className="block text-2xl font-bold text-white">500+</span>
                        <span className="text-xs text-neutral-200">සක්‍රීය සාමාජිකයින්</span>
                    </div>
                    <div className="rounded-xl border border-white/15 bg-[#9F1239]/90 p-4">
                        <span className="block text-2xl font-bold text-[#FFD600]">100%</span>
                        <span className="text-xs text-neutral-200">ප්‍රජා කැපවීම</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
