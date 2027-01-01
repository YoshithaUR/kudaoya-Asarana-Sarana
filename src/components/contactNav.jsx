import { FiMail, FiPhone } from 'react-icons/fi';

const ContactNavbar = () => (
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#0B0B0B] px-4 py-1.5 text-xs text-white">
        <div className="flex flex-wrap items-center gap-2.5">
            <span className="whitespace-nowrap rounded-full bg-[#FFD600] px-2.5 py-0.5 text-[11px] font-bold text-black">
                EST. 1991
            </span>
            <span className="font-sinhala text-neutral-200">
                අසරණ සරණ සමිති ශාලාව, කුඩාඔය, පිළිමතලාව.
            </span>

        </div>

        <div className="flex items-center gap-4">
            <a
                href="tel:+94771234567"
                className="flex items-center gap-1.5 whitespace-nowrap text-white no-underline transition-colors hover:text-[#FFD600]"
            >
                <FiPhone className="h-3.5 w-3.5 text-[#FFD600]" aria-hidden="true" />
                +94 77 123 4567
            </a>
            <a
                href="mailto:info@kudaoyaasarana.lk"
                className="flex items-center gap-1.5 whitespace-nowrap text-white no-underline transition-colors hover:text-[#FFD600]"
            >
                <FiMail className="h-3.5 w-3.5 text-[#BE123C]" aria-hidden="true" />
                info@kudaoyaasarana.lk
            </a>
        </div>
    </div>
);

export default ContactNavbar;
