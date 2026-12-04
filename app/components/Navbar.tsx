'use client';
import { useState, useEffect, lazy, Suspense } from 'react';
import Link from 'next/link';
import styles from './Navbar.module.css';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';

// Dynamic import — SearchModal is not needed on initial load
const SearchModal = lazy(() => import('./SearchModal'));

export default function Navbar() {
  const [scrolled,   setScrolled]   = useState(false);
  const [menuOpen,   setMenuOpen]   = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const { totalItems, openDrawer } = useCart();
  const { t, toggleLocale } = useLanguage();

  const navLinks = [
    { label: t.nav.home, href: '/' },
    { label: t.nav.collection, href: '/products' },
    { label: 'الكتالوج', href: '/catalog' },
    { label: 'تواصل معنا', href: '/contact' },
    { label: t.nav.categories, href: '/#collections' },
    { label: t.nav.faq, href: '/#faq' },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  return (
    <>
      <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
        <div className={styles.inner}>
          {/* Left nav links (Desktop) */}
          <div className={styles.leftLinks}>
            {navLinks.slice(0, 2).map(link => (
              <Link key={link.label} href={link.href} className={styles.link}>
                {link.label}
              </Link>
            ))}
          </div>

          {/* Logo (Centered on Desktop, Left on Mobile) */}
          <Link href="/" className={styles.logo}>
            <span className={styles.logoMain}>VERDE</span>
            <span className={styles.logoSub}>PARFUMS</span>
          </Link>

          {/* Right section: Links (desktop) + Icons (all devices) + Hamburger */}
          <div className={styles.rightSection}>
            <div className={styles.rightLinks}>
              {navLinks.slice(2).map(link => (
                <Link key={link.label} href={link.href} className={styles.link}>
                  {link.label}
                </Link>
              ))}
            </div>

            <div className={styles.icons}>
              {/* Language Switcher */}
              <button
                className="langBtn"
                onClick={toggleLocale}
                id="lang-switcher-btn"
                aria-label="Switch language"
                title={t.lang.switch}
              >
                🌐 {t.lang.switch}
              </button>

              {/* Search */}
              <button
                className={styles.iconBtn}
                aria-label="Search"
                id="nav-search-btn"
                onClick={() => setSearchOpen(true)}
              >
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
                </svg>
              </button>

              {/* Cart */}
              <button
                className={styles.iconBtn}
                aria-label={totalItems > 0 ? `Cart, ${totalItems} item${totalItems > 1 ? 's' : ''}` : 'Cart'}
                id="nav-cart-btn"
                onClick={openDrawer}
              >
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                  <line x1="3" y1="6" x2="21" y2="6"/>
                  <path d="M16 10a4 4 0 0 1-8 0"/>
                </svg>
                {totalItems > 0 && <span className={styles.badge}>{totalItems}</span>}
              </button>

              {/* Mobile hamburger */}
              <button
                className={`${styles.hamburger} ${menuOpen ? styles.open : ''}`}
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
                id="nav-mobile-menu-btn"
              >
                <span /><span /><span />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Full-Screen Menu */}
      <div
        className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}
        role="dialog"
        aria-modal={menuOpen}
        aria-label="Navigation menu"
        aria-hidden={!menuOpen}
        inert={!menuOpen ? true : undefined}
      >
        <div className={styles.mobileInner}>
          {/* Close Button */}
          <button
            className={styles.mobileClose}
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M18 6 6 18M6 6l12 12"/>
            </svg>
          </button>

          <div className={styles.mobileLogo}>VERDE</div>
          <nav className={styles.mobileNav}>
            {navLinks.map(link => (
              <Link
                key={link.label}
                href={link.href}
                className={styles.mobileLink}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/cart" className={styles.mobileLink} onClick={() => setMenuOpen(false)}>
              {t.nav.cart} {totalItems > 0 && `(${totalItems})`}
            </Link>
          </nav>

          <button
            className={styles.mobileSearchBtn}
            onClick={() => { setMenuOpen(false); setSearchOpen(true); }}
            id="mobile-search-btn"
            aria-label="Search fragrances"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            {t.nav.searchFragrances}
          </button>

          {/* Language toggle in mobile menu */}
          <button
            className="langBtn"
            onClick={() => { toggleLocale(); setMenuOpen(false); }}
            id="mobile-lang-btn"
            style={{ margin: '0.5rem auto', justifyContent: 'center' }}
          >
            🌐 {t.lang.switch}
          </button>

          <div className={styles.mobileFooter}>
            <p>{t.nav.cairo}</p>
          </div>
        </div>
      </div>

      {searchOpen && (
        <Suspense fallback={null}>
          <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
        </Suspense>
      )}
    </>
  );
}



