import { Mail, Phone } from 'lucide-react';

const ContactNavbar = () => (
    <div className="flex flex-wrap items-center justify-between gap-2 bg-neutral-950 px-4 py-1.5 text-xs text-white sm:flex-nowrap">
        <div className="flex items-center gap-2.5">
            <span className="whitespace-nowrap rounded-full bg-[#FFD600] px-2.5 py-0.5 text-[11px] font-semibold text-black">
                EST. 1991
            </span>
            <span className="whitespace-nowrap text-gray-200">
                සත හට සෙත... • ආලෝක මාවත, කුඩාඔය, පිළිමතලාව
            </span>
        </div>

        <div className="flex items-center gap-4">
            <a
                href="tel:+94771234567"
                className="flex items-center gap-1.5 whitespace-nowrap text-white no-underline transition-colors hover:text-[#FFD600]"
            >
                <Phone size={12} aria-hidden="true" />
                +94 77 123 4567
            </a>
            <a
                href="mailto:info@kudaoyaasarana.lk"
                className="flex items-center gap-1.5 whitespace-nowrap text-white no-underline transition-colors hover:text-[#FFD600]"
            >
                <Mail size={12} aria-hidden="true" />
                info@kudaoyaasarana.lk
            </a>
        </div>
    </div>
);

export default ContactNavbar;