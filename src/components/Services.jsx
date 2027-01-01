import { useState, useEffect } from 'react';
import {
    ArrowLeft, ArrowRight, Banknote, BriefcaseMedical, Flag, Flower2, GraduationCap,
    Landmark, Mic, Users, UsersRound
} from 'lucide-react';
import {
    FiArrowLeft,
    FiArrowRight,
    FiCheckCircle,
    FiGrid,
    FiMessageSquare,
    FiX,
} from 'react-icons/fi';
import { homeImages, slideImages } from '../assets/image';
import aboutImg from '../assets/about-img.png';

import '../styles/Services.css';

const servicesData = [
    {
        id: 1,
        icon: <Flower2 size={22} strokeWidth={2.2} aria-hidden="true" />,
        iconClass: 'service-card-icon--brown',
        category: 'අවමංගල්‍ය',
        image: slideImages[0],
        title: 'අවමංගල්‍ය අරමුදල',
        shortDesc: 'අවමංගල්‍ය උත්සව සඳහා පහසුකම් හා උපකරණ ලබාදීම.',

        longDesc:
            'ප්‍රදේශයේ පවුල්වල අවමංගල්‍ය අවස්ථාවලදී ඇතිවන ආර්ථික හා ප්‍රායෝගික අපහසුතා අවම කිරීම සඳහා අවශ්‍ය මූල්‍ය ආධාර, උපකරණ සහ අනෙකුත් පහසුකම් ලබාදීමේ සමාජ සත්කාරක වැඩසටහනකි. ප්‍රජාවේ සහයෝගය තුළින් දුෂ්කර අවස්ථාවලදී පවුල්වලට ශක්තියක් වීම අපගේ අරමුණයි.',

        details: [
            {
                h: 'අවමංගල්‍ය උපකරණ ලබාදීම',
                p: 'අවමංගල්‍ය කටයුතු සඳහා අවශ්‍ය පුටු, මේස සහ ලබාදිය හැකි වෙනත් උපකරණ පහසුකම් සැලසීම.'
            },
            {
                h: 'මූල්‍ය ආධාර ලබාදීම',
                p: 'ආර්ථික අපහසුතා ඇති පවුල්වල අවමංගල්‍ය කටයුතු සඳහා හැකි පරිදි මූල්‍ය සහාය ලබාදීම.'
            },
            {
                h: 'ප්‍රජා සහයෝගය',
                p: 'අවශ්‍ය අවස්ථාවලදී ප්‍රදේශවාසීන්ගේ සහයෝගය සම්බන්ධීකරණය කරමින් පවුල්වලට සහාය වීම.'
            }
        ],

        bullets: [
            'අවමංගල්‍ය කටයුතු සඳහා අවශ්‍ය උපකරණ ලබාදීම',
            'අවශ්‍යතා අනුව ආර්ථික සහාය සැලසීම',
            'ප්‍රදේශයේ ජනතාව අතර සහයෝගීතාව වර්ධනය කිරීම',
            'දුෂ්කර අවස්ථාවලදී පවුල්වලට අවශ්‍ය සහාය ලබාදීම',
            'අරමුදලේ සම්පත් විනිවිදභාවයෙන් යුතුව කළමනාකරණය කිරීම'
        ]
    },
    {
        id: 2,
        icon: <Banknote size={22} strokeWidth={2.2} aria-hidden="true" />,
        iconClass: 'service-card-icon--yellow',
        category: 'මූල්‍ය',
        image: slideImages[1],
        title: 'මූල්‍යාධාර',
        shortDesc: 'සාමාජිකයන්ගේ මූල්‍යමය අවශ්‍යතා වලදී ඊට අදාළ සහන සැපයීම.',

        longDesc:
            'සංවිධානයේ සාමාජිකයන්ට හදිසි මූල්‍යමය අවශ්‍යතා සහ ආර්ථික දුෂ්කරතා ඇතිවන අවස්ථාවලදී සහන සැලසීම මෙම වැඩසටහනේ ප්‍රධාන අරමුණයි. සාමාජිකයන්ගේ අවශ්‍යතා සලකා බලා, සංවිධානයේ අරමුදල් සහ පවතින සම්පත් අනුව මූල්‍ය ආධාර හා අනෙකුත් සහන ලබාදීමට කටයුතු කරනු ලබයි.',

        details: [
            {
                h: 'හදිසි මූල්‍ය ආධාර',
                p: 'හදිසි ආර්ථික දුෂ්කරතාවලට මුහුණ දෙන සාමාජිකයන් සඳහා හැකි පරිදි මූල්‍ය සහාය ලබාදීම.'
            },
            {
                h: 'විශේෂ අවස්ථා සඳහා සහන',
                p: 'අසනීප තත්ත්වයන්, හදිසි අනතුරු සහ අනපේක්ෂිත අවශ්‍යතා ඇතිවන අවස්ථාවලදී සුදුසු සහන සැලසීම.'
            },
            {
                h: 'සාමාජික සුබසාධනය',
                p: 'සාමාජිකයන්ගේ සුබසාධනය වැඩිදියුණු කිරීම සඳහා අවශ්‍යතා හඳුනාගෙන සහයෝගී වැඩපිළිවෙළක් ක්‍රියාත්මක කිරීම.'
            }
        ],

        bullets: [
            'හදිසි මූල්‍ය අවශ්‍යතා සඳහා සහන සැලසීම',
            'අසනීප හා හදිසි අනතුරු අවස්ථාවලදී සහාය ලබාදීම',
            'ආර්ථික අපහසුතා ඇති සාමාජිකයන්ට උපකාර කිරීම',
            'සාමාජික සුබසාධන වැඩසටහන් ක්‍රියාත්මක කිරීම',
            'අරමුදල් සාධාරණව හා විනිවිදභාවයෙන් කළමනාකරණය කිරීම'
        ]
    },
    {
        id: 3,
        icon: <GraduationCap size={22} strokeWidth={2.2} aria-hidden="true" />,
        iconClass: 'service-card-icon--blue',
        category: 'අධ්‍යාපන',
        image: slideImages[2],
        title: 'අධ්‍යාපන පහසුකම්',
        shortDesc: 'ශිෂ්‍යත්ව සහ අ.පො.ස. සාමාන්‍ය පෙළ හා උසස් පෙළ විභාග සමත් වන දරු දැරියන්ට ශිෂ්‍යාධාර ලබාදීම.',

        longDesc:
            'ප්‍රදේශයේ දරු දැරියන්ගේ අධ්‍යාපනික දියුණුව සහ අනාගත අභිවෘද්ධිය වෙනුවෙන් අධ්‍යාපන පහසුකම් සැලසීම මෙම වැඩසටහනේ අරමුණයි. අධ්‍යාපනික දක්ෂතා පෙන්වන දරුවන් සහ ආර්ථික අපහසුතා හේතුවෙන් අධ්‍යාපන කටයුතු කරගෙන යාමට අපහසු දරුවන් හඳුනාගෙන ශිෂ්‍යත්ව, ශිෂ්‍යාධාර, පොත්පත් සහ පාසල් උපකරණ ලබාදීමට කටයුතු කරනු ලබයි.',

        details: [
            {
                h: 'වාර්ෂික ශිෂ්‍යත්ව',
                p: 'අ.පො.ස. සාමාන්‍ය පෙළ හා උසස් පෙළ විභාගවලින් සමත් වන දරු දැරියන් දිරිමත් කිරීම සඳහා සුදුසුකම් අනුව ශිෂ්‍යාධාර ලබාදීම.'
            },
            {
                h: 'පොත්පත් හා පාසල් උපකරණ',
                p: 'අධ්‍යාපන කටයුතු සඳහා අවශ්‍ය පොත්පත්, ලිපිද්‍රව්‍ය සහ පාසල් උපකරණ ලබාදීම.'
            },
            {
                h: 'අධ්‍යාපනික මඟපෙන්වීම',
                p: 'උසස් අධ්‍යාපන අවස්ථා, වෘත්තීය මාර්ග සහ අනාගත අධ්‍යාපනික ඉලක්ක පිළිබඳ දරුවන් දැනුවත් කිරීම.'
            }
        ],

        bullets: [
            'අ.පො.ස. සාමාන්‍ය පෙළ හා උසස් පෙළ සමත් සිසුන් ඇගයීම',
            'සුදුසුකම් සහ අවශ්‍යතා අනුව ශිෂ්‍යත්ව හා ශිෂ්‍යාධාර ලබාදීම',
            'පාසල් පොත්පත් සහ ලිපිද්‍රව්‍ය බෙදාදීම',
            'අධ්‍යාපනික හා වෘත්තීය මාර්ගෝපදේශන වැඩසටහන් පැවැත්වීම',
            'දරුවන්ගේ දක්ෂතා සහ අධ්‍යාපනික හැකියාවන් වර්ධනය කිරීම'
        ]
    },
    {
        id: 4,
        icon: <Users size={22} strokeWidth={2.2} aria-hidden="true" />,
        iconClass: 'service-card-icon--green',
        category: 'ළමා හා ප්‍රජා',
        image: slideImages[3],
        title: 'ළමා හා ප්‍රජා සංවර්ධන',
        shortDesc: 'සංවිධානයේ අධීක්ෂණය යටතේ ළමා සමාජයක් පවත්වාගෙන යාම.',

        longDesc:
            'ළමා පරපුරේ පෞරුෂ වර්ධනය, නායකත්ව හැකියාවන් සහ සමාජීය වගකීම් පිළිබඳ අවබෝධය වැඩිදියුණු කිරීම සඳහා සංවිධානයේ අධීක්ෂණය යටතේ ළමා සමාජයක් පවත්වාගෙන යනු ලබයි. එමෙන්ම ගම්මානයේ ජනතාවගේ සහභාගීත්වයෙන් ප්‍රජා සහයෝගීතාව වර්ධනය කිරීම, පොදු ස්ථාන සංවර්ධනය කිරීම සහ පරිසරය සුරැකීමේ වැඩසටහන් ක්‍රියාත්මක කරනු ලබයි.',

        details: [
            {
                h: 'ළමා සමාජ වැඩසටහන්',
                p: 'දරුවන්ගේ නායකත්වය, නිර්මාණශීලීත්වය, කණ්ඩායම් හැඟීම සහ සමාජීය කුසලතා වර්ධනය කිරීම සඳහා වැඩසටහන් සංවිධානය කිරීම.'
            },
            {
                h: 'ප්‍රජා ශ්‍රමදාන',
                p: 'ගමේ මාර්ග, පොදු ස්ථාන සහ ප්‍රජා පහසුකම් පිරිසිදු කිරීම හා නඩත්තු කිරීම සඳහා ශ්‍රමදාන වැඩසටහන් පැවැත්වීම.'
            },
            {
                h: 'පරිසර සංරක්ෂණය',
                p: 'ගස් සිටුවීම, පරිසරය පිරිසිදුව තබාගැනීම සහ ස්වාභාවික සම්පත් ආරක්ෂා කිරීම පිළිබඳ ජනතාව දැනුවත් කිරීම.'
            }
        ],

        bullets: [
            'සංවිධානයේ අධීක්ෂණය යටතේ ළමා සමාජය පවත්වාගෙන යාම',
            'ළමා නායකත්ව හා පෞරුෂ සංවර්ධන වැඩසටහන් පැවැත්වීම',
            'පාසල් සහ අනෙකුත් පොදු ස්ථාන පිරිසිදු කිරීම හා නඩත්තු කිරීම',
            'ගස් සිටුවීම සහ පරිසර සංරක්ෂණ වැඩසටහන් ක්‍රියාත්මක කිරීම',
            'ගම්වාසීන්ගේ සහභාගීත්වයෙන් ප්‍රජා සංවර්ධන කටයුතු සිදු කිරීම'
        ]
    },
    {
        id: 5,
        icon: <BriefcaseMedical size={22} strokeWidth={2.2} aria-hidden="true" />,
        iconClass: 'service-card-icon--rose',
        category: 'සෞඛ්‍ය',
        image: slideImages[4],
        title: 'සෞඛ්‍ය සේවා',
        shortDesc: 'ප්‍රදේශවාසීන් සඳහා පෙරදිග හා බටහිර වෛද්‍ය ක්‍රම යටතේ නොමිලේ වෛද්‍ය සායන පැවැත්වීම.',

        longDesc:
            'ප්‍රදේශවාසීන්ගේ සෞඛ්‍ය තත්ත්වය නංවාලීම සහ ගුණාත්මක සෞඛ්‍ය සේවාවන් වෙත ප්‍රවේශය පහසු කිරීම මෙම වැඩසටහනේ අරමුණයි. පෙරදිග හා බටහිර වෛද්‍ය ක්‍රම පිළිබඳ දැනුම සහිත වෛද්‍යවරුන්ගේ සහභාගීත්වයෙන් නොමිලේ වෛද්‍ය සායන, සෞඛ්‍ය පරීක්ෂණ සහ රෝග නිවාරණ දැනුවත් කිරීමේ වැඩසටහන් සංවිධානය කිරීමට කටයුතු කරනු ලබයි.',

        details: [
            {
                h: 'නොමිලේ වෛද්‍ය සායන',
                p: 'සුදුසුකම් ලත් වෛද්‍යවරුන්ගේ සහභාගීත්වයෙන් පෙරදිග හා බටහිර වෛද්‍ය සේවා ලබාගැනීමේ අවස්ථා සැලසීම.'
            },
            {
                h: 'සෞඛ්‍ය පරීක්ෂණ',
                p: 'රුධිර පීඩනය, රුධිර සීනි මට්ටම සහ අනෙකුත් මූලික සෞඛ්‍ය දර්ශක පරීක්ෂා කිරීම සඳහා වැඩසටහන් පැවැත්වීම.'
            },
            {
                h: 'සෞඛ්‍ය දැනුවත් කිරීම',
                p: 'රෝග වළක්වා ගැනීම, පෝෂණය, පෞද්ගලික සනීපාරක්ෂාව සහ සෞඛ්‍ය සම්පන්න ජීවන රටාව පිළිබඳ ජනතාව දැනුවත් කිරීම.'
            }
        ],

        bullets: [
            'නොමිලේ වෛද්‍ය සායන සංවිධානය කිරීම',
            'පෙරදිග හා බටහිර වෛද්‍ය සේවා සඳහා පහසුකම් සැලසීම',
            'මූලික සෞඛ්‍ය පරීක්ෂණ පැවැත්වීම',
            'සෞඛ්‍ය හා රෝග නිවාරණ දැනුවත් කිරීමේ වැඩසටහන් පැවැත්වීම',
            'අවශ්‍යතා අනුව සුදුසු සෞඛ්‍ය සේවා වෙත යොමු කිරීම'
        ]
    },
    {
        id: 6,
        icon: <Landmark size={22} strokeWidth={2.2} aria-hidden="true" />,
        iconClass: 'service-card-icon--brown',
        category: 'ආගමික',
        image: homeImages.img1,
        title: 'ආගමික',
        shortDesc: 'ආගමික කටයුතු සඳහා මූල්‍යමය ආධාර සැපයීම.',

        longDesc:
            'ප්‍රදේශයේ ආගමික ස්ථානවල කටයුතු පවත්වාගෙන යාමට සහ ආගමික හා සංස්කෘතික සම්ප්‍රදායන් ආරක්ෂා කිරීමට අවශ්‍ය සහයෝගය ලබාදීම මෙම වැඩසටහනේ අරමුණයි. ආගමික උත්සව, පුණ්‍ය කටයුතු සහ ආගමික ස්ථානවල අත්‍යවශ්‍ය සංවර්ධන කටයුතු සඳහා සංවිධානයේ හැකියාව සහ පවතින සම්පත් අනුව මූල්‍යමය හා ද්‍රව්‍යමය ආධාර ලබාදීමට කටයුතු කරනු ලබයි.',

        details: [
            {
                h: 'ආගමික උත්සව සඳහා ආධාර',
                p: 'ප්‍රදේශයේ ආගමික උත්සව සහ පුණ්‍ය කටයුතු සාර්ථකව පැවැත්වීම සඳහා අවශ්‍ය සහයෝගය ලබාදීම.'
            },
            {
                h: 'ආගමික ස්ථාන සංවර්ධනය',
                p: 'විහාරස්ථාන සහ අනෙකුත් ආගමික ස්ථානවල අත්‍යවශ්‍ය නඩත්තු හා සංවර්ධන කටයුතු සඳහා සහාය වීම.'
            },
            {
                h: 'ආගමික හා සංස්කෘතික වැඩසටහන්',
                p: 'ආගමික වටිනාකම්, සදාචාරය සහ සංස්කෘතික සම්ප්‍රදායන් පිළිබඳ ජනතාව දැනුවත් කරන වැඩසටහන් සඳහා සහයෝගය ලබාදීම.'
            }
        ],

        bullets: [
            'ආගමික උත්සව සඳහා මූල්‍යමය සහ ද්‍රව්‍යමය ආධාර ලබාදීම',
            'ආගමික ස්ථානවල නඩත්තු කටයුතු සඳහා සහාය වීම',
            'පුණ්‍ය කටයුතු සහ දානමය වැඩසටහන් සඳහා දායක වීම',
            'ආගමික හා සංස්කෘතික වැඩසටහන් සංවිධානය කිරීම',
            'ආගමික ස්ථාන හා ප්‍රජාව අතර සහයෝගීතාව වර්ධනය කිරීම'
        ]
    },
    {
        id: 7,
        icon: <Flag size={22} strokeWidth={2.2} aria-hidden="true" />,
        iconClass: 'service-card-icon--yellow',
        category: 'ජාතික',
        image: homeImages.img2,
        title: 'ජාතික',
        shortDesc: 'ළමා සමාජය හා ඒකාබද්ධව අවුරුදු උත්සව හා වෙනත් ජාතික උත්සව පැවැත්වීම.',

        longDesc:
            'ජාතික සමගිය, සංස්කෘතික උරුමයන් සහ සාම්ප්‍රදායික වටිනාකම් ආරක්ෂා කරමින් ප්‍රදේශයේ ජනතාව අතර සහයෝගීතාව වර්ධනය කිරීම මෙම වැඩසටහනේ අරමුණයි. ළමා සමාජයේ සහභාගීත්වය ද ඇතිව සිංහල හා දෙමළ අලුත් අවුරුදු උත්සව සහ අනෙකුත් ජාතික සැමරුම් සංවිධානය කරමින් දරුවන්ගේ නිර්මාණශීලීත්වය, කණ්ඩායම් හැඟීම සහ සමාජීය සහභාගීත්වය දිරිමත් කරනු ලබයි.',

        details: [
            {
                h: 'සිංහල හා දෙමළ අලුත් අවුරුදු උත්සව',
                p: 'සාම්ප්‍රදායික අවුරුදු ක්‍රීඩා සහ සංස්කෘතික අංග ඇතුළත් උත්සව සංවිධානය කිරීම.'
            },
            {
                h: 'ජාතික දින සැමරුම්',
                p: 'ජාතික වැදගත්කමක් ඇති දින සැමරීම සඳහා දැනුවත් කිරීමේ සහ ප්‍රජා සහභාගීත්ව වැඩසටහන් පැවැත්වීම.'
            },
            {
                h: 'ළමා සහභාගීත්වය',
                p: 'ළමා සමාජයේ දරුවන්ට උත්සව සංවිධානය, සංස්කෘතික ක්‍රියාකාරකම් සහ කණ්ඩායම් වැඩ සඳහා සහභාගී වීමට අවස්ථා සැලසීම.'
            }
        ],

        bullets: [
            'ළමා සමාජය සමඟ එක්ව අලුත් අවුරුදු උත්සව පැවැත්වීම',
            'ජාතික හා සංස්කෘතික උත්සව සංවිධානය කිරීම',
            'සාම්ප්‍රදායික ක්‍රීඩා සහ සංස්කෘතික අංග ප්‍රවර්ධනය කිරීම',
            'දරුවන්ගේ කලාත්මක හා නිර්මාණශීලී හැකියාවන් දිරිමත් කිරීම',
            'ජනතාව අතර සමගිය සහ සහයෝගීතාව වර්ධනය කිරීම'
        ]
    },
    {
        id: 8,
        icon: <UsersRound size={22} strokeWidth={2.2} aria-hidden="true" />,
        iconClass: 'service-card-icon--green',
        category: 'සමාජ සේවා',
        image: homeImages.img3,
        title: 'සමාජ සේවා',
        shortDesc: 'මංමාවත් හා පොදු ස්ථාන ශ්‍රමදාන මගින් පිරිසිදු කිරීම.',

        longDesc:
            'ප්‍රදේශයේ ජනතාවට වඩාත් පිරිසිදු, සුරක්ෂිත සහ සුවපහසු පරිසරයක් නිර්මාණය කිරීම සඳහා සමාජ සේවා වැඩසටහන් ක්‍රියාත්මක කරනු ලබයි. ගම්වාසීන්ගේ සහභාගීත්වයෙන් මංමාවත්, පොදු ස්ථාන සහ ප්‍රජා පහසුකම් පිරිසිදු කිරීම, පරිසර සංරක්ෂණය සහ අවශ්‍යතා ඇති පුද්ගලයන්ට සහාය වීම සඳහා විවිධ වැඩසටහන් සංවිධානය කරනු ලබයි.',

        details: [
            {
                h: 'ශ්‍රමදාන වැඩසටහන්',
                p: 'ගමේ මංමාවත්, කාණු, පොදු ස්ථාන සහ ප්‍රජා පරිශ්‍ර පිරිසිදු කිරීම හා නඩත්තු කිරීම.'
            },
            {
                h: 'පොදු ස්ථාන සංවර්ධනය',
                p: 'ප්‍රජාව භාවිත කරන පොදු ස්ථාන පිරිසිදුව සහ ක්‍රමවත්ව පවත්වාගෙන යාමට අවශ්‍ය ශ්‍රම දායකත්වය ලබාදීම.'
            },
            {
                h: 'අවශ්‍යතා ඇති පුද්ගලයන්ට සහාය',
                p: 'අසරණ පවුල් සහ සහාය අවශ්‍ය පුද්ගලයන් හඳුනාගෙන පවතින සම්පත් අනුව සමාජ සහන වැඩසටහන් ක්‍රියාත්මක කිරීම.'
            }
        ],

        bullets: [
            'මංමාවත් හා පොදු ස්ථාන ශ්‍රමදාන මගින් පිරිසිදු කිරීම',
            'කාණු සහ පොදු පරිශ්‍ර නඩත්තු කිරීමට දායක වීම',
            'පරිසර සංරක්ෂණ හා පිරිසිදු කිරීමේ වැඩසටහන් පැවැත්වීම',
            'ප්‍රජා පහසුකම් වැඩිදියුණු කිරීම සඳහා සහයෝගය ලබාදීම',
            'අවශ්‍යතා ඇති පවුල් සඳහා සමාජ සහන වැඩසටහන් ක්‍රියාත්මක කිරීම'
        ]
    },
    {
        id: 9,
        icon: <Mic size={22} strokeWidth={2.2} aria-hidden="true" />,
        iconClass: 'service-card-icon--blue',
        category: 'දේශන',
        image: aboutImg,
        title: 'දේශන',
        shortDesc: 'දිවයිනේ ප්‍රසිද්ධ දේශකවරුන්ගේ සහභාගීත්වයෙන් විවිධ විෂයන් ඔස්සේ සාමාජිකයන් දැනුවත් කිරීම.',

        longDesc:
            'සාමාජිකයන්ගේ දැනුම, ආකල්ප සහ කුසලතා වර්ධනය කිරීම සඳහා විවිධ විෂය ක්ෂේත්‍ර පිළිබඳ දැනුවත් කිරීමේ දේශන සහ සම්මන්ත්‍රණ සංවිධානය කරනු ලබයි. දිවයිනේ ප්‍රසිද්ධ දේශකවරුන්, විෂය ප්‍රවීණයන් සහ අදාළ ක්ෂේත්‍රවල අත්දැකීම් ඇති පුද්ගලයන්ගේ සහභාගීත්වයෙන් සමාජය, අධ්‍යාපනය, සෞඛ්‍යය, නායකත්වය සහ පුද්ගල සංවර්ධනය වැනි මාතෘකා පිළිබඳ දැනුම බෙදාහදා ගැනීමට අවස්ථා සලසනු ලබයි.',

        details: [
            {
                h: 'විශේෂ දේශන',
                p: 'විවිධ ක්ෂේත්‍රවල ප්‍රවීණ දේශකවරුන්ගේ සහභාගීත්වයෙන් සාමාජිකයන්ගේ දැනුම වර්ධනය කරන දේශන පැවැත්වීම.'
            },
            {
                h: 'දැනුවත් කිරීමේ සම්මන්ත්‍රණ',
                p: 'සමාජීය ගැටලු, අධ්‍යාපනය, සෞඛ්‍යය සහ වර්තමාන සමාජ ප්‍රවණතා පිළිබඳ සාකච්ඡා හා සම්මන්ත්‍රණ සංවිධානය කිරීම.'
            },
            {
                h: 'නායකත්ව හා පෞරුෂ සංවර්ධනය',
                p: 'සන්නිවේදනය, කණ්ඩායම් වැඩ, නායකත්වය සහ ධනාත්මක ආකල්ප වර්ධනය සඳහා මඟපෙන්වීම් ලබාදීම.'
            }
        ],

        bullets: [
            'ප්‍රසිද්ධ දේශකවරුන්ගේ සහභාගීත්වයෙන් දේශන පැවැත්වීම',
            'සාමාජිකයන්ගේ දැනුම හා අවබෝධය වර්ධනය කිරීම',
            'නායකත්ව හා පෞරුෂ සංවර්ධන වැඩසටහන් පැවැත්වීම',
            'සමාජීය හා වර්තමාන ගැටලු පිළිබඳ දැනුවත් කිරීම',
            'සාමාජිකයන් අතර අදහස් හුවමාරුව සහ සාකච්ඡා ප්‍රවර්ධනය කිරීම'
        ]
    },

];

const Services = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [modalIndex, setModalIndex] = useState(null);

    const totalServices = servicesData.length;
    const currentService = servicesData[activeIndex];
    const activeService = modalIndex !== null ? servicesData[modalIndex] : null;

    useEffect(() => {
        document.body.style.overflow = activeService ? 'hidden' : '';
        return () => {
            document.body.style.overflow = '';
        };
    }, [activeService]);

    useEffect(() => {
        if (modalIndex === null) return undefined;

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                setModalIndex(null);
            } else if (event.key === 'ArrowLeft') {
                setModalIndex((prev) => (prev - 1 + totalServices) % totalServices);
            } else if (event.key === 'ArrowRight') {
                setModalIndex((prev) => (prev + 1) % totalServices);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [modalIndex, totalServices]);

    const handleModalPrev = () => {
        setModalIndex((prev) => (prev - 1 + totalServices) % totalServices);
    };

    const handleModalNext = () => {
        setModalIndex((prev) => (prev + 1) % totalServices);
    };

    const handleInquiryClick = () => {
        setModalIndex(null);
        setTimeout(() => {
            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
    };

    useEffect(() => {
        if (isPaused || activeService) return undefined;

        const timer = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % totalServices);
        }, 5000);

        return () => clearInterval(timer);
    }, [isPaused, activeService, totalServices]);

    const handlePrev = () => {
        setActiveIndex((prev) => (prev - 1 + totalServices) % totalServices);
    };

    const handleNext = () => {
        setActiveIndex((prev) => (prev + 1) % totalServices);
    };

    const visibleServices = Array.from({ length: 3 }, (_, offset) => {
        const index = (activeIndex + offset) % totalServices;
        return { service: servicesData[index], index, isActive: offset === 0 };
    });

    return (
        <section
            id="services"
            className="services-section"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            {/* Dynamic Full-Bleed Background */}
            {servicesData.map((service, index) => (
                <img
                    key={service.id}
                    src={service.image}
                    alt={service.title}
                    aria-hidden={index !== activeIndex}
                    className={`services-bg-image ${index === activeIndex ? 'is-active' : ''}`}
                />
            ))}

            {/* Dark Overlay */}
            <div className="services-overlay" aria-hidden="true" />

            {/* Centered Header & Active Service Details */}
            <div className="services-header">
                <span className="services-eyebrow-pill">
                    OUR SERVICES • අපගේ සේවාවන්
                </span>

                <h2 className="services-main-heading">
                    අපගේ සේවාවන්
                </h2>

                <div className="services-divider" aria-hidden="true">
                    <span className="services-divider-dash services-divider-dash--yellow" />
                    <span className="services-divider-dash services-divider-dash--rose" />
                    <span className="services-divider-dash services-divider-dash--brown" />
                </div>

                <div key={currentService.id} className="services-active-info">
                    <div className="services-active-meta">
                        <span className="services-active-num">
                            {String(currentService.id).padStart(2, '0')}
                        </span>
                        <span className="services-active-category">
                            {currentService.category}
                        </span>
                    </div>

                    <h3 className="services-active-title">
                        {currentService.title}
                    </h3>

                    <p className="services-active-desc">
                        {currentService.shortDesc}
                    </p>
                </div>
            </div>

            {/* Uniform 3-Card Auto-Sliding Row */}
            <div className="services-cards-grid">
                {visibleServices.map(({ service, index, isActive }) => (
                    <article
                        key={service.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => setActiveIndex(index)}
                        onKeyDown={(event) => {
                            if (event.key === 'Enter' || event.key === ' ') {
                                event.preventDefault();
                                setActiveIndex(index);
                            }
                        }}
                        className={`service-slide-card ${isActive ? 'is-active' : ''}`}
                    >
                        <div
                            className={`service-card-icon ${
                                isActive ? 'service-card-icon--active' : service.iconClass
                            }`}
                        >
                            {service.icon}
                        </div>

                        <div className="service-card-body">
                            <h3 className="service-card-title">
                                {service.title}
                            </h3>
                            <p className="service-card-desc">
                                {service.shortDesc}
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={(event) => {
                                event.stopPropagation();
                                setModalIndex(index);
                            }}
                            className="service-card-link"
                        >
                            විස්තර →
                        </button>
                    </article>
                ))}
            </div>

            {/* Bottom Controls */}
            <div className="services-controls">
                <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous service"
                    className="services-nav-btn"
                >
                    <ArrowLeft size={18} strokeWidth={2.5} aria-hidden="true" />
                </button>

                <span className="services-counter-pill">
                    {String(activeIndex + 1).padStart(2, '0')} / {String(totalServices).padStart(2, '0')}
                </span>

                <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next service"
                    className="services-nav-btn"
                >
                    <ArrowRight size={18} strokeWidth={2.5} aria-hidden="true" />
                </button>
            </div>

            {activeService && (
                <div
                    className="fixed inset-0 z-50 flex flex-col items-center justify-start overflow-y-auto bg-black/85 p-4 text-left backdrop-blur-sm sm:p-6"
                    onClick={() => setModalIndex(null)}
                    role="dialog"
                    aria-modal="true"
                    aria-label={activeService.title}
                >
                    <div className="my-auto flex w-full max-w-4xl flex-col items-center">
                        {/* Top Quick-Switch Service Pills */}
                        <div
                            className="mb-3 flex max-w-4xl flex-wrap items-center justify-center gap-2 sm:mb-4"
                            onClick={(event) => event.stopPropagation()}
                        >
                            {servicesData.map((service, idx) => (
                                <button
                                    key={service.id}
                                    type="button"
                                    onClick={() => setModalIndex(idx)}
                                    className={`font-sinhala cursor-pointer rounded-full px-3.5 py-1.5 text-xs transition ${
                                        idx === modalIndex
                                            ? 'border-0 bg-[#FFD600] font-bold text-black'
                                            : 'border border-white/15 bg-white/10 font-medium text-neutral-200 hover:bg-white/20'
                                    }`}
                                >
                                    {String(service.id).padStart(2, '0')} • {service.category}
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
                                    src={activeService.image}
                                    alt={activeService.title}
                                    className="absolute inset-0 h-full w-full object-cover opacity-55"
                                />
                                <div
                                    className="absolute inset-0 bg-gradient-to-t from-[#0E0D0B] via-[#0E0D0B]/50 to-[#0E0D0B]/30"
                                    aria-hidden="true"
                                />

                                <div className="relative z-10 flex items-center justify-between gap-2">
                                    <span className="rounded-full bg-[#FFD600] px-3 py-1 text-xs font-bold text-black">
                                        {String(activeService.id).padStart(2, '0')}
                                    </span>
                                    <span className="font-sinhala rounded-full border border-white/20 bg-black/60 px-3 py-1 text-[11px] font-medium text-white">
                                        {activeService.category}
                                    </span>
                                </div>

                                <div className="relative z-10 space-y-2 pt-16">
                                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FFD600] text-black shadow-lg">
                                        {activeService.icon}
                                    </span>
                                    <h3 className="font-heading m-0 text-2xl font-bold leading-tight text-white">
                                        {activeService.title}
                                    </h3>
                                    <p className="font-sinhala m-0 text-xs text-neutral-300">
                                        කුඩාඔය අසරණ සරණ සමිතිය • 1991 සිට
                                    </p>
                                </div>
                            </div>

                            {/* Right Light Details Panel */}
                            <div className="flex min-h-0 flex-col bg-[#FFFCF7] text-neutral-900 md:col-span-7 md:max-h-[calc(100vh-8rem)]">
                                {/* Scrollable Content */}
                                <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6 md:overflow-y-auto">
                                    <div className="flex shrink-0 items-center justify-between gap-3">
                                        <div className="flex items-center gap-2.5">
                                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FCE7F3] text-[#BE123C]">
                                                <FiGrid size={16} aria-hidden="true" />
                                            </span>
                                            <span className="font-sinhala text-xs font-bold uppercase tracking-wider text-[#7C2D12]">
                                                SERVICE DETAILS • සේවා විස්තර
                                            </span>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => setModalIndex(null)}
                                            aria-label="Close modal"
                                            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-neutral-300 bg-[#F5EFE6] text-neutral-800 transition hover:bg-[#E7DDD0]"
                                        >
                                            <FiX size={18} aria-hidden="true" />
                                        </button>
                                    </div>

                                    <div className="rounded-2xl border border-[#E5D7C3] border-l-4 border-l-[#BE123C] bg-[#F7EFE3] p-4 sm:p-5">
                                        <p className="font-sinhala m-0 text-sm font-medium leading-relaxed text-neutral-800 sm:text-[15px]">
                                            {activeService.longDesc}
                                        </p>
                                    </div>

                                    <div className="space-y-2.5">
                                        <h4 className="font-heading m-0 text-base font-bold text-neutral-900">
                                            ප්‍රධාන ප්‍රතිලාභ සහ තොරතුරු
                                        </h4>
                                        <div className="space-y-2">
                                            {activeService.bullets.map((bullet, idx) => (
                                                <div
                                                    key={idx}
                                                    className="font-sinhala flex items-start gap-3 rounded-xl border border-[#E5D7C3] bg-white px-4 py-2.5 text-xs text-neutral-700 sm:text-sm"
                                                >
                                                    <FiCheckCircle
                                                        size={16}
                                                        className="mt-0.5 shrink-0 text-[#7C2D12]"
                                                        aria-hidden="true"
                                                    />
                                                    <span>{bullet}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Pinned Bottom Navigation & Action Bar */}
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
                                            {String(modalIndex + 1).padStart(2, '0')} / {String(totalServices).padStart(2, '0')}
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
                                        onClick={handleInquiryClick}
                                        className="font-sinhala flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-neutral-900 bg-[#FFD600] px-4 py-2 text-xs font-bold text-black transition hover:bg-yellow-300 sm:px-5 sm:py-2.5"
                                    >
                                        <FiMessageSquare size={14} aria-hidden="true" />
                                        විමසීම් / දායක වන්න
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

export default Services;
