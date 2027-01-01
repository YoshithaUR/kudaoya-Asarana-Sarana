import { createElement, useState, useEffect } from 'react';
import {
  FiFolder,
  FiHeart,
  FiHome,
  FiInfo,
  FiMail,
  FiMenu,
  FiUserPlus,
  FiUsers,
  FiX,
} from 'react-icons/fi';
import { logoImg } from '../assets/image';

const navLinks = [
  { label: 'මුල් පිටුව', href: '#home', Icon: FiHome },
  { label: 'අප ගැන', href: '#about', Icon: FiInfo },
  { label: 'සේවාවන්', href: '#services', Icon: FiHeart },
  { label: 'කණ්ඩායම', href: '#team', Icon: FiUsers },
  { label: 'ව්‍යාපෘති', href: '#projects', Icon: FiFolder },
  { label: 'සම්බන්ධ වන්න', href: '#contact', Icon: FiMail },
];

const Navbar = ({ currentPage, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 60);
      if (currentScrollY > lastScrollY && currentScrollY > 120) {
        setIsHidden(true);
        setIsMobileMenuOpen(false);
      } else {
        setIsHidden(false);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    if (currentPage === 'history') return undefined;

    const sections = navLinks.map((link) => document.querySelector(link.href)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(`#${entry.target.id}`);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );

    sections.forEach((section) => observer.observe(section));
    return () => sections.forEach((section) => observer.unobserve(section));
  }, [currentPage]);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const handleNavClick = (event, href) => {
    event.preventDefault();
    if (onNavigate) {
      onNavigate(href === '#history' ? 'history' : 'home', href);
    } else {
      window.location.hash = href;
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const isActive = (href) =>
    activeSection === href || (currentPage === 'history' && href === '#history');

  return (
    <>
      <nav
        className={`sticky top-0 z-40 flex w-full items-center justify-between border-b border-white/10 bg-[#121212] px-4 py-3 transition-transform duration-300 lg:px-8 ${
          isScrolled ? 'shadow-lg' : ''
        } ${isHidden ? '-translate-y-full' : 'translate-y-0'}`}
      >
        <a
          href="#home"
          className="flex shrink-0 items-center gap-3 no-underline"
          onClick={(event) => handleNavClick(event, '#home')}
        >
          <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-white p-0.5">
            <img src={logoImg} alt="Kudaoya Logo" className="h-full w-full rounded-full object-contain" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-heading whitespace-nowrap text-base font-bold leading-tight text-white sm:text-lg">
              කුඩාඔය අසරණ සරණ
            </span>
            <span className="font-sinhala whitespace-nowrap text-xs font-medium leading-tight text-[#FFD600]">
              සමාජ සේවා සමිතිය
            </span>
          </span>
        </a>

        <ul className="hidden list-none items-center gap-1 rounded-full border border-white/10 bg-[#1F1F1F] p-1 lg:flex">
          {navLinks.map(({ label, href, Icon }) => (
            <li key={href}>
              <a
                href={href}
                aria-current={isActive(href) ? 'page' : undefined}
                onClick={(event) => handleNavClick(event, href)}
                className={`font-sinhala flex items-center gap-1.5 whitespace-nowrap rounded-full text-sm transition no-underline ${
                  isActive(href)
                    ? 'bg-[#FFD600] px-4 py-1.5 font-semibold text-black'
                    : 'px-3 py-1.5 text-[#FFD600]/90 hover:text-white'
                }`}
              >
                {createElement(Icon, {
                  size: 15,
                  'aria-hidden': true,
                })}
                <span>{label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            className="font-sinhala hidden cursor-pointer items-center gap-2 rounded-full border-0 bg-[#BE123C] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#9F1239] lg:flex"
            onClick={(event) => handleNavClick(event, '#membership')}
          >
            <FiUserPlus size={16} aria-hidden="true" />
            අප හා එක්වන්න
          </button>

          <button
            type="button"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#1F1F1F] text-white lg:hidden"
            onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMobileMenuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            className="absolute inset-0 h-full w-full border-0 bg-black/60"
            aria-label="Close navigation menu"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <aside
            id="mobile-navigation"
            className="absolute right-0 top-0 flex h-full w-[min(22rem,88vw)] flex-col border-l border-white/10 bg-[#121212] p-5 text-white shadow-2xl"
          >
            <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-white p-0.5">
                  <img src={logoImg} alt="Kudaoya Logo" className="h-full w-full rounded-full object-contain" />
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="font-heading text-base font-bold text-white">කුඩාඔය අසරණ සරණ</span>
                  <span className="font-sinhala text-xs text-[#FFD600]">සමාජ සේවා සමිතිය</span>
                </span>
              </div>
              <button
                type="button"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#1F1F1F] text-white"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Close menu"
              >
                <FiX size={18} />
              </button>
            </div>

            <ul className="flex list-none flex-col gap-2 p-0">
              {navLinks.map(({ label, href, Icon }) => (
                <li key={href}>
                  <a
                    href={href}
                    aria-current={isActive(href) ? 'page' : undefined}
                    onClick={(event) => handleNavClick(event, href)}
                    className={`font-sinhala flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm transition no-underline ${
                      isActive(href)
                        ? 'bg-[#FFD600] font-semibold text-black'
                        : 'text-[#FFD600]/90 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {createElement(Icon, { size: 17, 'aria-hidden': true })}
                    <span>{label}</span>
                  </a>
                </li>
              ))}
            </ul>

            <button
              type="button"
              className="font-sinhala mt-auto flex cursor-pointer items-center justify-center gap-2 rounded-full border-0 bg-[#BE123C] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#9F1239]"
              onClick={(event) => handleNavClick(event, '#membership')}
            >
              <FiUserPlus size={17} aria-hidden="true" />
              අප හා එක්වන්න
            </button>
          </aside>
        </div>
      )}
    </>
  );
};

export default Navbar;
