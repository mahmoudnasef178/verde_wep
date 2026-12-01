'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/app/context/CartContext';
import { useLanguage } from '@/app/context/LanguageContext';
import { translateNotes, translateSubtitle, translateTag } from '@/app/lib/translations';
import { api, type ApiProduct } from '@/app/lib/api';
import { products as staticProducts, get10mlPrice, getFakeOriginalPrice, getSalePrice, getFakeOriginal10mlPrice, getSale10mlPrice } from '@/app/lib/products';
import styles from './ProductsSection.module.css';

// Olfactory pyramid images from the perfume folders (Image #3 in each perfume set)
const NEW_PYRAMID_IMAGES: Record<string, string> = {
  'fortis-rex': '/products/fortis-rex/3.webp',
  'sultan-dore': '/products/sultan-dore/3.webp',
  'marin-bleu': '/products/marin-bleu/3.webp',
  'marin-blue': '/products/marin-bleu/3.webp',
  'frost-line': '/products/frost-line/3.webp',
  'blanc-pur': '/products/blanc-pur/3.webp',
  'mangue-epicee': '/products/mangue-epicee/3.webp',
  'cavaro': '/products/cavaro/3.webp',
  'rexon': '/products/rexon/3.webp',
  'incenso': '/products/incenso/3.webp',
  'velor': '/products/velor/3.webp',
  'solver': '/products/solver/3.webp',
};

function ProductCard({ product }: { product: ApiProduct }) {
  const [hovering, setHovering] = useState(false);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();
  const { t, locale, isAr } = useLanguage();
  const inStock = product.inStock !== false;

  const isDiscoverBox = product.slug === 'discover-box' || product.slug === 'winter-discover-box' || product.slug.includes('discover');
  const base10ml = product.price10ml != null && Number(product.price10ml) > 0 ? Number(product.price10ml) : get10mlPrice(product.price, product.slug);
  const sale10ml = product.price10ml != null && Number(product.price10ml) > 0 ? Number(product.price10ml) : getSale10mlPrice(base10ml);
  const fakeOriginal10ml = product.originalPrice10ml != null && Number(product.originalPrice10ml) > 0 ? Number(product.originalPrice10ml) : getFakeOriginal10mlPrice(base10ml);
  const fakeOriginal50ml = product.originalPrice != null && Number(product.originalPrice) > 0 ? Number(product.originalPrice) : getFakeOriginalPrice(product.price);
  const sale50ml = product.originalPrice != null && Number(product.originalPrice) > 0 ? Number(product.price) : getSalePrice(product.price);

  // Prioritize new olfactory pyramid images from the user's perfume folders
  const pyramidImg = NEW_PYRAMID_IMAGES[product.slug] || product.pyramidImg || '';

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!inStock) return;
    const finalSize = isDiscoverBox ? (product.volume || '5 x 10 ML') : '50 ML';
    addToCart(product, 1, finalSize);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div
      className={`${styles.card} ${!inStock ? styles.cardOutOfStock : ''}`}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      id={`product-card-${product._id}`}
    >
      <Link
        href={`/products/${product.slug}`}
        className={styles.imgWrap}
        aria-label={`View ${product.name}`}
      >
        {product.tag && (
          <span className={`${styles.tag} ${product.tag === 'NEW' ? styles.tagNew : ''}`}>
            {translateTag(product.tag, locale)}
          </span>
        )}
        {!inStock && (
          <span className={styles.outOfStockBadge}>
            {t.products.outOfStock || (isAr ? 'نفد من المخزون' : 'OUT OF STOCK')}
          </span>
        )}
        <Image
          src={product.img}
          alt={`عطر ${product.name} الفاخر من VERDE Perfumes`}
          width={400}
          height={500}
          loading="lazy"
          sizes="(max-width: 480px) 47vw, (max-width: 960px) 33vw, 22vw"
          className={`${styles.img} ${hovering && pyramidImg ? styles.imgHovered : ''}`}
        />

        {pyramidImg && (
          <div className={`${styles.pyramidOverlay} ${hovering ? styles.pyramidOverlayVisible : ''}`}>
            <Image
              src={pyramidImg}
              alt={`الهرم العطري لعطر ${product.name}`}
              width={400}
              height={500}
              loading="lazy"
              sizes="(max-width: 480px) 47vw, (max-width: 960px) 33vw, 22vw"
              className={styles.pyramidCompositeImg}
            />

            {inStock ? (
              <button
                type="button"
                className={`${styles.quickAddBtn} ${added ? styles.quickAddBtnAdded : ''}`}
                onClick={handleAddToCart}
                aria-label={`Quick add ${product.name} to cart`}
              >
                {added ? (
                  <>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>{t.products.added || (isAr ? 'تمت الإضافة' : 'Added')}</span>
                  </>
                ) : (
                  <>
                    <span className={styles.quickAddPlus}>+</span>
                    <span>{t.products.quickAdd || (isAr ? 'إضافة لسلة المشتريات' : 'Add to Cart')}</span>
                  </>
                )}
              </button>
            ) : (
              <div
                className={`${styles.quickAddBtn} ${styles.addBtnDisabled}`}
                style={{ cursor: 'not-allowed', opacity: 0.85 }}
              >
                <span>{t.products.outOfStock || (isAr ? 'نفد من المخزون' : 'OUT OF STOCK')}</span>
              </div>
            )}
          </div>
        )}
      </Link>

      <div className={styles.info}>
        <div className={styles.infoTop}>
          <Link href={`/products/${product.slug}`} className={styles.nameLink}>
            <h3 className={styles.name}>{product.name}</h3>
          </Link>
          <p className={styles.subtitle}>{translateSubtitle(product.subtitle, locale)}</p>
        </div>
        <div className={styles.infoBottom}>
          <span className={styles.priceContainer}>
            <span className={styles.fakeOriginalPrice}>
              {isDiscoverBox
                ? `${fakeOriginal50ml.toLocaleString()} ${isAr ? 'ج.م' : 'EGP'}`
                : `${fakeOriginal10ml.toLocaleString()} - ${fakeOriginal50ml.toLocaleString()} ${isAr ? 'ج.م' : 'EGP'}`}
            </span>
            <span className={styles.price}>
              {isDiscoverBox
                ? `${sale50ml.toLocaleString()} ${isAr ? 'ج.م' : 'EGP'}`
                : `${sale10ml.toLocaleString()} - ${sale50ml.toLocaleString()} ${isAr ? 'ج.م' : 'EGP'}`}
            </span>
          </span>
          <button
            className={`${styles.addBtn} ${!inStock ? styles.addBtnDisabled : added ? styles.addBtnAdded : ''}`}
            id={`add-to-cart-${product._id}`}
            aria-label={inStock ? `Add ${product.name} to cart` : `${product.name} is out of stock`}
            onClick={inStock ? handleAddToCart : undefined}
            disabled={!inStock}
          >
            {!inStock ? (
              <span>{t.products.outOfStock || (isAr ? 'نفد من المخزون' : 'OUT OF STOCK')}</span>
            ) : added ? (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                {t.products.added}
              </>
            ) : (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                {t.products.add}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

// Map static products to ApiProduct shape as fallback
function mapStatic(): ApiProduct[] {
  return staticProducts.map(p => ({
    ...p,
    _id: String(p.id),
    rating: 0,
    numReviews: 0,
    stock: 99,
    inStock: true,
    isActive: true,
    reviews: [],
  }));
}

const PRODUCT_ORDER_PRIORITY: Record<string, number> = {
  'winter-discover-box': 1,
  'discover-box': 2,
  'cavaro': 3,
  'rexon': 4,
  'incenso': 5,
  'velor': 6,
  'solver': 7,
  'fortis-rex': 8,
  'sultan-dore': 9,
  'marin-bleu': 10,
  'frost-line': 11,
  'blanc-pur': 12,
  'mangue-epicee': 13,
};

function sortProductsList(list: ApiProduct[]): ApiProduct[] {
  return [...list].sort((a, b) => {
    const orderA = PRODUCT_ORDER_PRIORITY[a.slug] ?? (a.sortOrder ?? 99);
    const orderB = PRODUCT_ORDER_PRIORITY[b.slug] ?? (b.sortOrder ?? 99);
    return orderA - orderB;
  });
}

interface ProductsSectionProps {
  featured?: boolean;
}

export default function ProductsSection({ featured = false }: ProductsSectionProps) {
  const [apiProducts, setApiProducts] = useState<ApiProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const { t } = useLanguage();

  const loadProducts = useCallback(async () => {
    try {
      const res = await api.getProducts();
      if (res.data && res.data.length > 0) {
        setApiProducts(sortProductsList(res.data));
      } else {
        setApiProducts(sortProductsList(mapStatic()));
      }
    } catch {
      setApiProducts(sortProductsList(mapStatic()));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadProducts(); }, [loadProducts]);

  return (
    <section className={`${styles.section}${featured ? ` ${styles.featured}` : ''}`} id="products">
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>{t.products.eyebrow}</p>
          <h2 className={styles.heading}>
            {t.products.heading}
          </h2>
          <p className={styles.subheading}>
            {t.products.subheading}
          </p>
        </div>

        <div className={styles.grid}>
          {loading
            ? mapStatic().map(p => <ProductCard key={p._id} product={p} />)
            : apiProducts.map(p => <ProductCard key={p._id} product={p} />)
          }
        </div>
      </div>
    </section>
  );
}
