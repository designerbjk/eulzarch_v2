import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { Menu, X } from 'lucide-react';
import { site } from '../config/site';

const menu = [
  { to: '/project/gallery', label: '설계사례' },
  { to: '/business', label: '업무내용' },
  { to: '/company', label: '회사소개' },
  { to: '/news', label: '양성화 안내' },
  { to: '/cases', label: '양성화 사례' },
  { to: '/blog', label: '블로그' },
  { to: '/project/movie', label: '홍보영상' },
  { to: '/contact', label: '문의' },
];

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const LogoHeading = pathname === '/' ? 'h1' : 'div';
  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    if (!isMenuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [isMenuOpen]);

  return (
    <header id="header" className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="shell flex h-16 items-center justify-between gap-6 lg:h-[72px]">
        <LogoHeading>
          <Link to="/" onClick={closeMenu} className="flex items-center gap-4">
            <img src={site.logoPath} alt={`${site.companyName} 로고`} width={153} height={116} className="h-12 w-auto" />
            <span className="hidden border-l border-line pl-4 text-xs font-normal leading-5 text-graphite sm:block">
              엔지니어링 종합건축사사무소
              <br />
              부동산 개발 시행사
            </span>
          </Link>
        </LogoHeading>

        <nav aria-label="메인 네비게이션" className="hidden lg:block">
          <ul className="flex items-center gap-5 text-[15px] xl:gap-7">
            {menu.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  className={({ isActive }) =>
                    `block whitespace-nowrap border-b-2 py-1 hover:border-ink ${isActive ? 'border-ink font-semibold' : 'border-transparent'}`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
            <li>
              <a href={site.phoneHref} className="block whitespace-nowrap border-l border-line py-1 pl-7 font-semibold tabular-nums">
                {site.phone}
              </a>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          className="-mr-3 flex h-12 w-12 items-center justify-center lg:hidden"
          aria-label={isMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X aria-hidden="true" size={26} /> : <Menu aria-hidden="true" size={26} />}
        </button>
      </div>

      <div
        id="mobile-navigation"
        className={`fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-white lg:hidden ${isMenuOpen ? 'block' : 'hidden'}`}
      >
        <nav aria-label="모바일 네비게이션" className="shell py-4">
          <ul>
            {menu.map(({ to, label }) => (
              <li key={to} className="border-b border-line">
                <Link to={to} onClick={closeMenu} className="block py-4 text-xl font-semibold">{label}</Link>
              </li>
            ))}
          </ul>
          <a href={site.phoneHref} className="mt-8 inline-block text-xl font-semibold tabular-nums">{site.phone}</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
