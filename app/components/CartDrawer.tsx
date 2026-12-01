'use client';
import { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart } from '@/app/context/CartContext';
import { useLanguage } from '@/app/context/LanguageContext';
import { translateSubtitle, translateVolume } from '@/app/lib/translations';
import { get10mlPrice, getSalePrice, getSale10mlPrice } from '@/app/lib/products';
import styles from './CartDrawer.module.css';

export default function CartDrawer() {
  const { items, isDrawerOpen, closeDrawer, removeFromCart, updateQuantity, subtotal, totalItems } = useCart();
  const { t, locale, isAr } = useLanguage();
  const router = useRouter();

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    if (isDrawerOpen) {
      window.addEventListener('keydown', handleKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isDrawerOpen, closeDrawer]);

  const handleCheckoutClick = () => {
    closeDrawer();
    router.push('/checkout');
  };

  if (!isDrawerOpen) return null;

  return (
    <div className={styles.overlay} onClick={closeDrawer} id="cart-drawer-overlay">
      <div className={styles.drawer} onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.headerTitle}>
            <span className={styles.icon}>🛍️</span>
            <h2>{t.cart.title}</h2>
            <span className={styles.badge}>{totalItems}</span>
          </div>
          <button className={styles.closeBtn} onClick={closeDrawer} aria-label="Close cart" id="cart-drawer-close">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {/* Cart Items List */}
        <div className={styles.itemsList}>
          {items.length === 0 ? (
            <div className={styles.empty}>
              <div className={styles.emptyIcon}>🌿</div>
              <p className={styles.emptyTitle}>{t.cart.empty}</p>
              <p className={styles.emptySub}>{t.cart.emptySub}</p>
              <Link href="/#products" onClick={closeDrawer} className={styles.emptyBtn}>
                {t.cart.exploreCollection}
              </Link>
            </div>
          ) : (
            items.map(({ product, quantity, size, price: itemPrice }) => {
              const is10ml = size === '10 ML';
              const fallbackPrice = is10ml
                ? (product.price10ml != null && Number(product.price10ml) > 0 ? Number(product.price10ml) : getSale10mlPrice(get10mlPrice(product.price, product.slug)))
                : (product.originalPrice != null && Number(product.originalPrice) > 0 ? Number(product.price) : getSalePrice(product.price));
              const unitPrice = itemPrice ?? fallbackPrice;
              const isDiscover = product.slug.includes('discover');
              const displayVolume = size && !isDiscover
                ? translateSubtitle(`${size} — EXTRAIT DE PARFUM`, locale)
                : translateSubtitle(product.subtitle, locale);
              const itemKey = `${product._id}_${size || '50ML'}`;

              return (
                <div key={itemKey} className={styles.item} id={`cart-item-${itemKey}`}>
                  <Link href={`/products/${product.slug}`} onClick={closeDrawer} className={styles.itemImgWrap}>
                    <Image src={product.img} alt={product.name} width={90} height={115} className={styles.itemImg} />
                  </Link>

                  <div className={styles.itemDetails}>
                    <div className={styles.itemTop}>
                      <div>
                        <Link href={`/products/${product.slug}`} onClick={closeDrawer} className={styles.itemName}>
                          {product.name} {size === '10 ML' ? <span style={{ fontSize: '0.75rem', color: '#5aad78', fontWeight: 600 }}>({translateVolume(size, locale)})</span> : null}
                        </Link>
                        <p className={styles.itemVolume}>{displayVolume}</p>
                      </div>
                      <button
                        className={styles.removeBtn}
                        onClick={() => removeFromCart(product._id, size)}
                        aria-label={`Remove ${product.name}`}
                        id={`remove-item-${itemKey}`}
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <polyline points="3 6 5 6 21 6"/>
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                        </svg>
                      </button>
                    </div>

                    <div className={styles.itemBottom}>
                      <div className={styles.qtyControls}>
                        <button
                          className={styles.qtyBtn}
                          onClick={() => updateQuantity(product._id, quantity - 1, size)}
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span className={styles.qtyNum}>{quantity}</span>
                        <button
                          className={styles.qtyBtn}
                          onClick={() => updateQuantity(product._id, quantity + 1, size)}
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                      <span className={styles.itemPrice}>{(unitPrice * quantity).toLocaleString()} {isAr ? 'ج.م' : 'EGP'}</span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer / Summary */}
        {items.length > 0 && (
          <div className={styles.footer}>
            <div className={styles.subtotalRow}>
              <span className={styles.subtotalLabel}>{t.cart.subtotal}</span>
              <span className={styles.subtotalVal}>{subtotal.toLocaleString()} {isAr ? 'ج.م' : 'EGP'}</span>
            </div>
            <p className={styles.taxNote}>{t.cart.taxesIncluded}</p>

            <div className={styles.footerActions}>
              <Link href="/cart" onClick={closeDrawer} className={styles.viewCartBtn} id="cart-drawer-view-page">
                {t.cart.viewCartPage}
              </Link>
              <button
                className={styles.checkoutBtn}
                onClick={handleCheckoutClick}
                id="cart-drawer-checkout"
              >
                {t.cart.checkout} · {subtotal.toLocaleString()} {isAr ? 'ج.م' : 'EGP'}
              </button>
              <div className={styles.sslSecurityNote}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#5aad78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
                <span>{t.cart.ssl}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
