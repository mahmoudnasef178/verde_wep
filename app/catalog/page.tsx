import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { products } from '../lib/products';
import { SITE_URL } from '../lib/seo';
import styles from '../seo-pages.module.css';

export const metadata: Metadata = {
  title: 'Catalog | Luxury Perfumes in Egypt',
  description: 'Browse the official VERDE Perfumes catalog: luxury Extrait de Parfum fragrances and discovery boxes in Egypt.',
  alternates: { canonical: `${SITE_URL}/catalog` },
};

export default function CatalogPage() {
  return (
    <>
      <Navbar />
      <main className={styles.page}>
        <div className={styles.container}>
          <p className={styles.eyebrow}>VERDE PERFUMES</p>
          <h1 className={styles.title}>عطور فيردي</h1>
          <p className={styles.intro}>
            الكتالوج الرسمي لعطور VERDE. اكتشف عطور Extrait de Parfum الفاخرة ومجموعات الاستكشاف، واختر الرائحة الأقرب لذوقك.
          </p>
          <section className={styles.grid} aria-label="VERDE perfume catalog">
            {products.map((product) => (
              <Link key={product.slug} href={`/products/${product.slug}`} className={styles.card}>
                <h2>{product.name}</h2>
                <p>{product.description.split('\n')[0]}</p>
              </Link>
            ))}
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
