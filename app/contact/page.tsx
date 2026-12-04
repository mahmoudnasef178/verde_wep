import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { SITE_URL, SOCIAL_LINKS } from '../lib/seo';
import styles from '../seo-pages.module.css';

export const metadata: Metadata = {
  title: 'Contact VERDE Perfumes',
  description: 'Contact VERDE Perfumes for fragrance recommendations, orders, and support in Egypt.',
  alternates: { canonical: `${SITE_URL}/contact` },
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className={styles.page}>
        <div className={styles.container}>
          <p className={styles.eyebrow}>VERDE PERFUMES</p>
          <h1 className={styles.title}>تواصل معنا</h1>
          <p className={styles.intro}>
            تحتاج مساعدة في اختيار عطر، أو تريد متابعة طلبك؟ فريق VERDE جاهز لمساعدتك عبر واتساب أو حساباتنا الرسمية.
          </p>
          <section className={styles.contactGrid} aria-label="Contact VERDE Perfumes">
            <a className={styles.contactCard} href={SOCIAL_LINKS.whatsapp} target="_blank" rel="noopener noreferrer">
              <strong>WhatsApp</strong><span>راسل فريق VERDE مباشرة</span>
            </a>
            <a className={styles.contactCard} href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer">
              <strong>Instagram</strong><span>@verde_perfumes</span>
            </a>
            <Link className={styles.contactCard} href="/catalog">
              <strong>الكتالوج</strong><span>اكتشف جميع عطور VERDE</span>
            </Link>
            <Link className={styles.contactCard} href="/#faq">
              <strong>الأسئلة الشائعة</strong><span>إجابات سريعة عن الطلب والتوصيل</span>
            </Link>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
