'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { products as allProducts } from '@/app/lib/products';
import { useLanguage } from '@/app/context/LanguageContext';
import {
  translateFamily,
  translateIntensity,
  translateNotes,
  translateOccasion,
  translateSeason,
  translateSubtitle,
  translateTag,
} from '@/app/lib/translations';
import styles from './SearchModal.module.css';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

function normalizeArabic(text: string): string {
  return text
    .toLowerCase()
    .replace(/[ً-ٟ]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .trim();
}

const BRAND_SEARCH_TERMS = [
  'فيردي',
  'فيردى',
  'عطور فيردي',
  'عطور فيردى',
  'برفانات فيردي',
  'برفان فيردي',
  'عطورات فيردي',
  'براند فيردي',
  'متجر فيردي',
  'عطور',
  'عطر',
  'برفان',
  'برفانات',
  'verde',
  'verde perfumes',
  'verde parfums',
];

export default function SearchModal({ isOpen, onClose }: Props) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const { t, locale, isAr } = useLanguage();

  const suggestions = t.search.suggestions;

  const normalizedQuery = normalizeArabic(query);
  const isBrandQuery = BRAND_SEARCH_TERMS.some(
    term => normalizedQuery === normalizeArabic(term) || (normalizedQuery.length >= 3 && normalizeArabic(term).includes(normalizedQuery))
  );

  const results = normalizedQuery.length > 0
    ? (isBrandQuery
        ? allProducts
        : allProducts.filter(p => {
            const searchCorpus = [
              p.name,
              p.slug,
              p.subtitle,
              translateSubtitle(p.subtitle, 'ar'),
              p.description,
              p.longDescription,
              p.family,
              translateFamily(p.family, 'ar'),
              p.intensity || '',
              translateIntensity(p.intensity, 'ar'),
              p.tag || '',
              translateTag(p.tag, 'ar'),
              ...p.notes,
              ...translateNotes(p.notes, 'ar'),
              ...(p.season || []),
              ...translateSeason(p.season, 'ar'),
              ...(p.occasion || []),
              ...translateOccasion(p.occasion, 'ar'),
            ]
              .map(item => normalizeArabic(item))
              .join(' ');

            return searchCorpus.includes(normalizedQuery);
          })
      )
    : [];

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      const resetQuery = setTimeout(() => setQuery(''), 0);
      return () => clearTimeout(resetQuery);
    }
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose} id="search-overlay">
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        {/* Search input */}
        <div className={styles.inputRow}>
          <svg className={styles.searchIcon} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            ref={inputRef}
            id="search-input"
            type="text"
            placeholder={t.search.placeholder}
            className={styles.input}
            value={query}
            onChange={e => setQuery(e.target.value)}
            autoComplete="off"
          />
          {query && (
            <button className={styles.clearBtn} onClick={() => setQuery('')} aria-label="Clear search">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          )}
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close search" id="search-close-btn">
            ESC
          </button>
        </div>

        {/* Suggestions (no query) */}
        {!query && (
          <div className={styles.suggestions}>
            <p className={styles.suggestLabel}>{t.search.popularSearches}</p>
            <div className={styles.suggestTags}>
              {suggestions.map(s => (
                <button
                  key={s}
                  className={styles.tag}
                  onClick={() => setQuery(s)}
                  id={`suggestion-${s.toLowerCase()}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Results */}
        {query && (
          <div className={styles.results}>
            {results.length === 0 ? (
              <div className={styles.empty}>
                <span className={styles.emptyIcon} aria-hidden="true">○</span>
                <p className={styles.emptyTitle}>{t.search.noResultsFor} &quot;{query}&quot;</p>
                <p className={styles.emptyHint}>{t.search.trySearching}</p>
              </div>
            ) : (
              <>
                <p className={styles.resultCount}>{results.length} {results.length > 1 ? t.search.fragrances : t.search.fragrance} {t.search.found}</p>
                <div className={styles.resultGrid}>
                  {results.map(p => (
                    <Link
                      key={p.id}
                      href={`/products/${p.slug}`}
                      onClick={onClose}
                      className={styles.card}
                      id={`search-result-${p.id}`}
                    >
                      <div className={styles.cardImg}>
                        <Image src={p.img} alt={p.name} width={120} height={150} className={styles.img} />
                        {p.tag && <span className={styles.cardTag}>{translateTag(p.tag, locale)}</span>}
                      </div>
                      <div className={styles.cardInfo}>
                        <h3 className={styles.cardName}>{p.name}</h3>
                        <p className={styles.cardNotes}>{translateNotes(p.notes, locale).join(' · ')}</p>
                        <p className={styles.cardPrice}>{p.price.toLocaleString()} {isAr ? 'ج.م' : 'EGP'}</p>
                        <span className={styles.cardBtn}>
                          {t.search.viewDetails}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
