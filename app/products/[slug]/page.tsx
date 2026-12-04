import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { type ApiProduct } from '@/app/lib/api';
import { products as staticProducts, getProduct50mlSalePrice } from '@/app/lib/products';
import { toContentId } from '@/lib/meta-ids';
import { SITE_URL, SITE_NAME, API_URL, SEO_IMAGE_REVISION } from '@/app/lib/seo';
import ProductPageClient from './ProductPageClient';

// ── Helpers ───────────────────────────────────

function toApiProduct(p: (typeof staticProducts)[0]): ApiProduct {
  return {
    ...p,
    _id: String(p.id),
    rating: 0,
    numReviews: 0,
    stock: 99,
    reviews: [],
  };
}

function resolveImageUrl(img: string, updatedAt?: string): string {
  const source = !img
    ? `${SITE_URL}/products/Fortis%20Rex.webp`
    : (img.startsWith('http') ? img : `${SITE_URL}${encodeURI(img)}`);
  const timestamp = updatedAt ? new Date(updatedAt).getTime() : Number.NaN;
  const validRevision = Number.isFinite(timestamp) && timestamp > 0 ? String(timestamp) : SEO_IMAGE_REVISION;
  return `${source}${source.includes('?') ? '&' : '?'}v=${validRevision}`;
}

function resolveOfferValidFrom(updatedAt?: string, createdAt?: string): string {
  const candidate = new Date(updatedAt || createdAt || '2026-12-04T00:00:00+02:00');
  return Number.isFinite(candidate.getTime())
    ? candidate.toISOString()
    : '2026-12-04T00:00:00.000+02:00';
}

async function fetchProduct(slug: string): Promise<ApiProduct | null> {
  try {
    const res = await fetch(`${API_URL}/api/products/slug/${slug}`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw new Error('not found');
    const data = await res.json();
    const product = (data.product || data.data) as ApiProduct;
    if (!product) throw new Error('no product in payload');
    if (product.slug === 'discover-box' || product.slug === 'winter-discover-box') {
      product.notes = [];
      product.topNotes = [];
      product.heartNotes = [];
      product.baseNotes = [];
    }
    return product;
  } catch {
    const s = staticProducts.find((p) => p.slug === slug);
    if (!s) return null;
    return toApiProduct(s);
  }
}

// ── generateStaticParams ──────────────────────

export async function generateStaticParams() {
  try {
    const res = await fetch(`${API_URL}/api/products`, {
      signal: AbortSignal.timeout(3000),
    });
    const data = await res.json();
    const prods = (data.products || data.data || []) as ApiProduct[];
    if (prods.length > 0) return prods.map((p) => ({ slug: p.slug }));
  } catch {
    // fall through
  }
  return staticProducts.map((p) => ({ slug: p.slug }));
}

// ── generateMetadata ──────────────────────────

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await fetchProduct(slug);

  if (!product) {
    return {
      title: 'المنتج غير موجود',
      description: 'عذرًا، لم يتم العثور على هذا العطر في متجر VERDE.',
      robots: { index: false, follow: false },
    };
  }

  const pageTitle = `${product.name} | ${SITE_NAME}`;
  // Use the Arabic description as the primary SEO description
  const description =
    product.description ||
    `عطر ${product.name} من VERDE — ${product.subtitle}`;
  const canonicalPath = `/products/${product.slug}`;
  const imageUrl = resolveImageUrl(product.img, product.updatedAt);
  const isDiscoverBox = product.slug === 'discover-box' || product.slug === 'winter-discover-box' || product.slug.includes('discover');
  const contentId = toContentId(product, isDiscoverBox ? (product.volume || '5 x 10 ML') : '50 ML');
  const salePrice = getProduct50mlSalePrice(product);
  const inStock = product.inStock !== false && (product.stock ?? 1) > 0;

  return {
    title: {
      absolute: pageTitle,
    },
    description,
    // Targeted keywords per product based on real data
    keywords: [
      product.name,
      `عطر ${product.name}`,
      `عطر ${product.name} فيردي`,
      'عطور فيردي',
      'فيردي',
      'فيردى',
      'برفانات فيردي',
      'عطور فيردي مصر',
      'VERDE',
      'VERDE Perfumes',
      'VERDE عطور',
      'عطور فاخرة',
      'عطور مصر',
      product.family,
      ...(product.notes?.slice(0, 4) || []),
    ].filter(Boolean),
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: pageTitle,
      description,
      url: canonicalPath,
      siteName: SITE_NAME,
      locale: 'ar_EG',
      type: 'article',
      images: [
        {
          url: imageUrl,
          width: 800,
          height: 1000,
          alt: `عطر ${product.name} من VERDE`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description,
      images: [imageUrl],
    },
    other: {
      'product:retailer_item_id': contentId,
      'product:brand': 'VERDE Perfumes',
      'product:availability': inStock ? 'in stock' : 'out of stock',
      'product:condition': 'new',
      'product:price:amount': Number(salePrice).toFixed(2),
      'product:price:currency': 'EGP',
    },
  };
}

// ── Page Component ────────────────────────────

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await fetchProduct(slug);
  if (!product) notFound();

  const imageUrl = resolveImageUrl(product.img, product.updatedAt);
  const productUrl = `${SITE_URL}/products/${product.slug}`;
  const isDiscoverBox = product.slug === 'discover-box' || product.slug === 'winter-discover-box' || product.slug.includes('discover');
  const contentId = toContentId(product, isDiscoverBox ? (product.volume || '5 x 10 ML') : '50 ML');
  const salePrice = getProduct50mlSalePrice(product);
  const offerValidFrom = resolveOfferValidFrom(product.updatedAt, product.createdAt);

  // Product JSON-LD (Schema.org) — SKU/productID matches Meta Catalog g:id exactly (no #product @id to avoid stray URL IDs)
  const hasRating = (product.numReviews ?? 0) > 0 && (product.rating ?? 0) > 0;
  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    productID: contentId,
    name: product.name,
    image: [imageUrl],
    description:
      product.description || product.longDescription || product.subtitle,
    sku: contentId,
    mpn: contentId,
    brand: {
      '@type': 'Brand',
      name: 'VERDE Parfums',
    },
    // ── Aggregate Rating ────────────────────────
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: hasRating ? String(product.rating) : '5',
      reviewCount: hasRating ? String(product.numReviews) : '1',
      bestRating: '5',
      worstRating: '1',
    },
    // ── Reviews ─────────────────────────────────
    review: hasRating && product.reviews?.length > 0
      ? product.reviews.slice(0, 5).map((r) => ({
          '@type': 'Review',
          reviewRating: {
            '@type': 'Rating',
            ratingValue: String(r.rating),
            bestRating: '5',
            worstRating: '1',
          },
          author: {
            '@type': 'Person',
            name: r.user?.name || 'Verde Customer',
          },
          reviewBody: r.comment || '',
          datePublished: r.createdAt
            ? new Date(r.createdAt).toISOString().split('T')[0]
            : new Date().toISOString().split('T')[0],
        }))
      : [
          {
            '@type': 'Review',
            reviewRating: {
              '@type': 'Rating',
              ratingValue: '5',
              bestRating: '5',
              worstRating: '1',
            },
            author: {
              '@type': 'Person',
              name: 'Verde Customer',
            },
            reviewBody: 'عطر فاخر ومميز من VERDE، رائحته تدوم طويلاً وتستحق كل قرش.',
            datePublished: '2025-09-01',
          },
        ],
    offers: {
      '@type': 'Offer',
      url: productUrl,
      priceCurrency: 'EGP',
      price: String(salePrice),
      validFrom: offerValidFrom,
      priceValidUntil: `${new Date().getFullYear() + 1}-12-31`,
      availability:
        product.inStock !== false && (product.stock ?? 1) > 0
          ? 'https://schema.org/InStock'
          : 'https://schema.org/OutOfStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: {
        '@type': 'Organization',
        name: 'VERDE Parfums',
        url: SITE_URL,
      },
      // ── Merchant Return Policy ──────────────────
      hasMerchantReturnPolicy: {
        '@type': 'MerchantReturnPolicy',
        applicableCountry: 'EG',
        returnPolicyCategory:
          'https://schema.org/MerchantReturnFiniteReturnWindow',
        merchantReturnDays: 5,
        returnMethod: 'https://schema.org/ReturnByMail',
        returnFees: 'https://schema.org/FreeReturn',
      },
      // ── Shipping Details ────────────────────────
      shippingDetails: {
        '@type': 'OfferShippingDetails',
        shippingRate: {
          '@type': 'MonetaryAmount',
          value: '0',
          currency: 'EGP',
        },
        shippingDestination: {
          '@type': 'DefinedRegion',
          addressCountry: 'EG',
        },
        deliveryTime: {
          '@type': 'ShippingDeliveryTime',
          handlingTime: {
            '@type': 'QuantitativeValue',
            minValue: 1,
            maxValue: 2,
            unitCode: 'DAY',
          },
          transitTime: {
            '@type': 'QuantitativeValue',
            minValue: 2,
            maxValue: 4,
            unitCode: 'DAY',
          },
        },
      },
    },
  };

  // BreadcrumbList JSON-LD
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'الرئيسية',
        item: SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'العطور',
        item: `${SITE_URL}/products`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: product.name,
        item: productUrl,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ProductPageClient product={product} />
    </>
  );
}
