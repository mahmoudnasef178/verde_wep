/**
 * Browser-side counterpart of the canonical Catalog ID policy. The API test suite
 * imports and compares both modules on every `npm run test:meta` run.
 */
export function isValidCatalogSlug(value) {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(String(value || '').trim().toLowerCase());
}

export function toContentId(product, size) {
  if (!product) return '';
  const slug = String(product.slug || '').trim().toLowerCase();
  if (!isValidCatalogSlug(slug)) {
    console.warn('[toContentId] Invalid or missing catalog slug; event/feed item skipped.', product.name || product._id || 'unknown');
    return '';
  }
  if (slug === 'discover-box' || slug === 'winter-discover-box' || slug.includes('discover')) return slug;

  const normalizedSize = typeof size === 'string' ? size.toLowerCase().replace(/\s+/g, '') : '';
  return normalizedSize.includes('10ml') ? `${slug}-10ml` : `${slug}-50ml`;
}

export function isValidCatalogId(value) {
  const id = String(value || '').trim().toLowerCase();
  return id === 'discover-box' ||
    id === 'winter-discover-box' ||
    /^[a-z0-9]+(?:-[a-z0-9]+)*-(?:10ml|50ml)$/.test(id);
}
