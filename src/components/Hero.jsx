import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Heart, Play } from 'lucide-react';
import heroBg from '../assets/hero-bg.png';
import { slideImages } from '../assets/image';
import { useData } from '../context/DataContext';

function useCounter(target, duration = 1800) {
    const [count, setCount] = useState(0);
    const rafRef = useRef(null);

    useEffect(() => {
        let start = null;
        const step = (ts) => {
            if (!start) start = ts;
            const progress = Math.min((ts - start) / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(ease * target));
            if (progress < 1) rafRef.current = requestAnimationFrame(step);
        };
        const delay = setTimeout(() => {
            rafRef.current = requestAnimationFrame(step);
        }, 600);
        return () => {
            clearTimeout(delay);
            cancelAnimationFrame(rafRef.current);
        };
    }, [target, duration]);

    return count;
}

const Hero = () => {
    const { siteData } = useData();
    const heroData = siteData?.hero || {};
    const members = useCounter(heroData.membersCount || 189);
    const years = useCounter(heroData.yearsCount || 35);
    const projects = useCounter(heroData.projectsCount || 35);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [prevIndex, setPrevIndex] = useState(slideImages.length > 1 ? slideImages.length - 1 : 0);

    useEffect(() => {
        if (!slideImages || slideImages.length < 2) return undefined;
        const timer = setInterval(() => {
            setPrevIndex(currentIndex);
            setCurrentIndex((currentIndex + 1) % slideImages.length);
        }, 5500);
        return () => clearInterval(timer);
    }, [currentIndex]);

    const scrollToSection = (sectionId) => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section
            id="home"
            className="relative flex min-h-[600px] w-full items-center overflow-hidden bg-[#0B0B0B] text-white lg:min-h-[650px]"
        >
            <div className="absolute inset-0 z-0 overflow-hidden lg:left-[42%]" aria-hidden="true">
                <div className="relative h-full w-full overflow-hidden">
                    {slideImages?.length > 0 ? (
                        slideImages.map((image, index) => {
                            const isCurrent = index === currentIndex;
                            const isPrevious = index === prevIndex;

                            return (
                                <img
                                    key={image}
                                    src={image}
                                    alt=""
                                    className={`absolute inset-0 h-full w-full object-cover object-center transition-all ${
                                        isCurrent
                                            ? 'z-10 scale-100 opacity-100 duration-[1500ms] ease-out'
                                            : isPrevious
                                              ? 'z-0 scale-105 opacity-40 blur-sm duration-1000 ease-in-out'
                                              : 'z-0 scale-105 opacity-0 blur-sm duration-1000 ease-in-out'
                                    }`}
                                />
                            );
                        })
                    ) : (
                        <img src={heroBg} alt="" className="h-full w-full object-cover object-center" />
                    )}
                </div>
            </div>

            <div
                className="absolute inset-0 z-[1] bg-gradient-to-b from-[#0B0B0B]/75 via-[#0B0B0B]/95 to-[#0B0B0B] lg:bg-gradient-to-r lg:from-[#0B0B0B] lg:via-[#0B0B0B]/95 lg:to-transparent"
                aria-hidden="true"
            />

            <svg
                className="absolute left-[calc(42%-1px)] top-0 z-10 hidden h-full w-36 lg:block"
                viewBox="0 0 140 650"
                preserveAspectRatio="none"
                fill="none"
                aria-hidden="true"
            >
                <path d="M0 0H112C24 120 24 530 112 650H0V0Z" fill="#0B0B0B" />
                <path d="M112 0C24 120 24 530 112 650" stroke="#FFD600" strokeWidth="5" />
                <path
                    d="M132 0C44 120 44 530 132 650"
                    stroke="white"
                    strokeWidth="2"
                    strokeDasharray="7 9"
                />
            </svg>

            <svg
                className="absolute bottom-0 left-0 z-10 h-24 w-full lg:hidden"
                viewBox="0 0 400 96"
                preserveAspectRatio="none"
                fill="none"
                aria-hidden="true"
            >
                <path d="M0 96V76C100 18 300 18 400 76V96H0Z" fill="#0B0B0B" />
                <path d="M0 76C100 18 300 18 400 76" stroke="#FFD600" strokeWidth="4" />
                <path
                    d="M0 61C100 3 300 3 400 61"
                    stroke="white"
                    strokeWidth="2"
                    strokeDasharray="7 9"
                />
            </svg>

            <div className="relative z-20 w-full max-w-2xl space-y-6 px-6 py-12 lg:px-12">
                <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-xs font-medium text-neutral-900">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FFD600]" aria-hidden="true" />
                    1991 සිට ප්‍රජා සේවයේ • පිළිමතලාව
                </div>

                <h1 className="mb-0 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
                    {heroData.titleLine1 || 'කුඩාඔය'}{' '}
                    {heroData.titleAccent || 'අසරණ සරණ'}{' '}
                    {heroData.titleAccent || 'සරණ'}{' '}
                    {heroData.titlePlain || 'සමිතිය'}
                </h1>

                <p className="mb-0 max-w-lg text-sm font-normal leading-relaxed text-neutral-300 sm:text-base">
                    {heroData.subtitle ||
                        'නව ලොවක් කරා පියනගන අපගේ ගමනට ඔබත් එක්වන්න. සහයෝගය සහ සංවර්ධනය තුළින් ශක්තිමත් හෙටක් ගොඩනගමු.'}
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                    <button
                        type="button"
                        className="flex items-center gap-2 rounded-full border-0 bg-[#FFD600] px-6 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-yellow-300"
                        onClick={() => scrollToSection('membership')}
                    >
                        <Heart size={16} aria-hidden="true" />
                        අප හා එක්වන්න
                        <ArrowRight size={16} aria-hidden="true" />
                    </button>
                    <button
                        type="button"
                        className="rounded-full border-0 bg-white px-6 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-neutral-100"
                        onClick={() => scrollToSection('projects')}
                    >
                        ව්‍යාපෘති බලන්න
                    </button>
                </div>

                <div className="grid w-full max-w-lg grid-cols-1 gap-2 pt-5 sm:grid-cols-3 lg:max-w-[calc(42vw-4rem)] lg:grid-cols-1 xl:max-w-[calc(42vw-4rem)] xl:grid-cols-3 2xl:max-w-lg">
                    <div className="min-w-0 rounded-xl border border-white/10 bg-[#3B2118]/90 p-3.5">
                        <span className="block text-2xl font-bold text-[#FFD600]">{years}+</span>
                        <span className="whitespace-nowrap text-xs text-neutral-300">සේවා වසර (1991 සිට)</span>
                    </div>
                    <div className="min-w-0 rounded-xl border border-white/10 bg-[#3B2118]/90 p-3.5">
                        <span className="block text-2xl font-bold text-white">{members}+</span>
                        <span className="whitespace-nowrap text-xs text-neutral-300">සක්‍රීය සාමාජිකයින්</span>
                    </div>
                    <div className="min-w-0 rounded-xl border border-white/10 bg-[#3B2118]/90 p-3.5">
                        <span className="block text-2xl font-bold text-white">{projects}+</span>
                        <span className="whitespace-nowrap text-xs text-neutral-300">ව්‍යාපෘති ගණන</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
