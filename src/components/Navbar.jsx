import { createElement, useState, useEffect } from 'react';
import {
  FolderKanban,
  HandHeart,
  History,
  House,
  Info,
  ChevronRight,
  Mail,
  Menu,
  Users,
  UserPlus,
  X,
} from 'lucide-react';
import { logoImg } from '../assets/image';

const navLinks = [
  { label: 'මුල් පිටුව', href: '#home', Icon: House },
  { label: 'අප ගැන', href: '#about', Icon: Info },
  { label: 'ඉතිහාසය', href: '#history', Icon: History },
  { label: 'සේවාවන්', href: '#services', Icon: HandHeart },
  { label: 'කණ්ඩායම', href: '#team', Icon: Users },
  { label: 'ව්‍යාපෘති', href: '#projects', Icon: FolderKanban },
  { label: 'සම්බන්ධ වන්න', href: '#contact', Icon: Mail },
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
        className={`sticky top-0 z-40 flex w-full items-center justify-between bg-white px-4 py-3 transition-transform duration-300 lg:px-8 ${
          isScrolled ? 'shadow-md' : 'shadow-sm'
        } ${isHidden ? '-translate-y-full' : 'translate-y-0'}`}
      >
        <a
          href="#home"
          className="flex shrink-0 items-center gap-3 no-underline"
          onClick={(event) => handleNavClick(event, '#home')}
        >
          <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-[#FFD600] p-1.5">
            <img src={logoImg} alt="" className="h-full w-full rounded-full object-contain" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-sinhala whitespace-nowrap text-base font-semibold leading-tight text-neutral-900 sm:text-lg">
              කුඩාඔය අසරණ සරණ
            </span>
            <span className="font-sinhala whitespace-nowrap text-sm leading-tight text-neutral-500">
             සතහට සෙත....
            </span>
          </span>
        </a>

        <ul className="hidden list-none items-center gap-0 rounded-full border border-neutral-200 bg-neutral-100 p-1 shadow-sm lg:flex xl:gap-1">
          {navLinks.map(({ label, href, Icon }) => (
            <li key={href}>
              <a
                href={href}
                aria-current={isActive(href) ? 'page' : undefined}
                onClick={(event) => handleNavClick(event, href)}
                className={`group font-sinhala flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-1.5 text-xs transition-all duration-200 xl:gap-1.5 xl:px-3 xl:text-sm ${
                  isActive(href)
                    ? 'bg-[#0F172A] px-3 font-semibold text-white shadow-md xl:px-4'
                    : 'text-neutral-700 hover:bg-white hover:text-[#0B3C78] hover:shadow-sm'
                }`}
              >
                <span
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full transition-colors xl:h-6 xl:w-6 ${
                    isActive(href)
                      ? 'bg-[#FFD600] text-[#0F172A]'
                      : 'text-neutral-500 group-hover:bg-[#FFD600]/40 group-hover:text-[#0B3C78]'
                  }`}
                >
                  {createElement(Icon, {
                    size: 14,
                    className: 'h-3 w-3 xl:h-3.5 xl:w-3.5',
                    'aria-hidden': true,
                  })}
                </span>
                <span>{label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            className="font-sinhala hidden items-center gap-2 rounded-full border-0 bg-[#0B3C78] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#082D5C] lg:flex"
            onClick={(event) => handleNavClick(event, '#membership')}
          >
            <UserPlus size={16} aria-hidden="true" />
            අප හා එක්වන්න
          </button>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-900 lg:hidden"
            onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            className="absolute inset-0 h-full w-full border-0 bg-black/50"
            aria-label="Close navigation menu"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <aside
            id="mobile-navigation"
            className="absolute right-0 top-0 flex h-full w-[min(22rem,88vw)] flex-col bg-white p-5 shadow-2xl"
          >
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-[#FFD600] p-1.5">
                  <img src={logoImg} alt="" className="h-full w-full rounded-full object-contain" />
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="font-sinhala text-base font-semibold leading-tight text-neutral-900">කුඩාඔය අසරණ සරණ</span>
                  <span className="font-sinhala text-sm leading-tight text-neutral-500">සමාජ සේවා සමිතිය</span>
                </span>
              </div>
              <button
                type="button"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-800"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Close menu"
              >
                <X size={18} />
              </button>
            </div>

            <ul className="mt-4 flex list-none flex-col gap-2">
              {navLinks.map(({ label, href, Icon }) => (
                <li key={href}>
                  <a
                    href={href}
                    aria-current={isActive(href) ? 'page' : undefined}
                    onClick={(event) => handleNavClick(event, href)}
                    className={`group font-sinhala flex items-center gap-3 rounded-2xl border px-3 py-2.5 text-base transition-all duration-200 ${
                      isActive(href)
                        ? 'border-[#0F172A] bg-[#0F172A] font-semibold text-white shadow-md'
                        : 'border-transparent text-neutral-700 hover:border-neutral-200 hover:bg-neutral-50 hover:text-[#0B3C78]'
                    }`}
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        isActive(href)
                          ? 'bg-[#FFD600] text-[#0F172A]'
                          : 'bg-neutral-100 text-neutral-500 group-hover:bg-[#FFD600]/40 group-hover:text-[#0B3C78]'
                      }`}
                    >
                      {createElement(Icon, { size: 18, 'aria-hidden': true })}
                    </span>
                    <span className="flex-1">{label}</span>
                    <ChevronRight
                      size={16}
                      className={isActive(href) ? 'text-[#FFD600]' : 'text-neutral-400'}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>

            <button
              type="button"
              className="font-sinhala mt-auto flex items-center justify-center gap-2 rounded-full border-0 bg-[#0B3C78] px-5 py-3 text-sm font-medium text-white hover:bg-[#082D5C]"
              onClick={(event) => handleNavClick(event, '#membership')}
            >
              <UserPlus size={17} aria-hidden="true" />
              අප හා එක්වන්න
            </button>
          </aside>
        </div>
      )}
    </>
  );
};

export default Navbar;
