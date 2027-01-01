import { HandHeart, HeartHandshake, TrendingUp, ShieldCheck } from 'lucide-react';
import aboutImg from '../assets/about-img.png';
import { useData } from '../context/DataContext';

const valuesData = [
    {
        icon: <HandHeart size={20} strokeWidth={2} aria-hidden="true" />,
        color: 'bg-[#1D4ED8]',
        title: 'සහයෝගය',
        text: 'එකිනෙකාට උදව් කිරීම',
    },
    {
        icon: <HeartHandshake size={20} strokeWidth={2} aria-hidden="true" />,
        color: 'bg-[#DC2626]',
        title: 'සේවාව',
        text: 'ප්‍රජාවට කැප වීම',
    },
    {
        icon: <TrendingUp size={20} strokeWidth={2} aria-hidden="true" />,
        color: 'bg-[#15803D]',
        title: 'සංවර්ධනය',
        text: 'අඛණ්ඩ තිරසාර වර්ධනය',
    },
    {
        icon: <ShieldCheck size={20} strokeWidth={2} aria-hidden="true" />,
        color: 'bg-[#7C2D12]',
        title: 'විශ්වාසය',
        text: 'විනිවිදභාවයෙන් යුත් සේවය',
    },
];

const About = () => {
    const { siteData } = useData();
    const aboutData = siteData?.about || {};

    return (
        <section id="about" className="w-full bg-[#F0F7F4] px-4 py-16 sm:px-6 lg:px-12">
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-[repeat(12,minmax(0,1fr))] lg:gap-12">
                <div className="lg:col-span-[5]">
                    <div className="overflow-hidden rounded-2xl border border-neutral-300/80 bg-white p-1.5 shadow-sm">
                        <img
                            src={aboutImg}
                            alt="Kudaoya Community Support"
                            className="aspect-[4/3] h-auto w-full rounded-xl object-cover"
                        />
                    </div>
                </div>

                <div className="space-y-5 lg:col-span-[7]">
                    <p className="mb-0 text-xs font-semibold uppercase tracking-wider text-neutral-600">
                        {aboutData.eyebrow || 'OUR STORY & VISION'} • අපගේ ඉතිහාසය
                    </p>

                    <h2 className="mb-0 text-3xl font-bold leading-tight text-neutral-900 sm:text-4xl">
                        {aboutData.titleLine1 || 'අපගේ'}{' '}
                        {aboutData.titleAccent || 'අරමුණ සහ ඉතිහාසය'}
                    </h2>

                    <p className="mb-0 text-sm leading-relaxed text-neutral-700 sm:text-base">
                        {aboutData.desc1 ||
                            'කුඩාඔය අසරණ සරණ සමිතිය 1991 වසරේදී ප්‍රදේශවාසී ගම්වාසීන්ගේ සහයෝගයෙන් ආරම්භ කරන ලද නොමැකෙන සමාජ සත්කාරක සංවිධානයකි.'}
                    </p>

                    <div className="space-y-1.5 rounded-xl border border-neutral-200 border-l-4 border-l-[#FFD600] bg-white p-5 shadow-xs">
                        <h3 className="mb-0 text-base font-bold text-neutral-900">
                            අපගේ ප්‍රධාන මෙහෙවර
                        </h3>
                        <p className="mb-0 text-sm leading-relaxed text-neutral-600">
                            {aboutData.desc2 ||
                                'ග්‍රාමීය මට්ටමින් අසරණ වූ පවුල්වලට, වැඩිහිටියන්ට සහ පාසල් දරුවන්ට මූල්‍යමය හා ද්‍රව්‍යමය අතින් සහාය වීම අපගේ මූලික යුතුකමයි.'}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-3.5 pt-1 sm:grid-cols-2">
                        {valuesData.map((value) => (
                            <div
                                key={value.title}
                                className="flex items-center gap-3.5 rounded-xl border border-neutral-200/80 bg-white p-3.5 shadow-xs"
                            >
                                <span
                                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white ${value.color}`}
                                >
                                    {value.icon}
                                </span>
                                <span className="min-w-0">
                                    <span className="block text-sm font-bold text-neutral-900">
                                        {value.title}
                                    </span>
                                    <span className="block text-xs text-neutral-600">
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
