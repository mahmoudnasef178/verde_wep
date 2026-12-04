import sharp from 'sharp';
import { existsSync, mkdirSync } from 'fs';
import path from 'path';

const BASE = 'f:/Verde Wep/prodect images';
const DEST_BASE = 'f:/Verde Wep/verde-web/public/products';

// Map: source PNG  →  gallery slug  →  card filename(s)
const mapping = [
  {
    src: `${BASE}/Blanc Pur/Verde Blanc Pur Luxury Fragrance Display.png`,
    slug: 'blanc-pur',
    cards: ['Blanc Pur.webp'],
  },
  {
    src: `${BASE}/Cavaro/Cavaro Verde Luxury Perfume Set.png`,
    slug: 'cavaro',
    cards: ['Cavaro.webp'],
  },
  {
    src: `${BASE}/Fortis rex/Verde Fortis Rex Luxury Perfume Display.png`,
    slug: 'fortis-rex',
    cards: ['Fortis Rex.webp'],
  },
  {
    src: `${BASE}/Frost Line/Frost Line Luxury Perfume Set.png`,
    slug: 'frost-line',
    cards: ['Frost Line.webp'],
  },
  {
    src: `${BASE}/Incenso/Verde Incenso Luxury Perfume Still Life.png`,
    slug: 'incenso',
    cards: ['Incenso.webp'],
  },
  {
    src: `${BASE}/Mangue Epice/Verde Mangue Epicee Luxury Fragrance.png`,
    slug: 'mangue-epicee',
    cards: ['Mangue Epicee.webp'],
  },
  {
    src: `${BASE}/Marin Bleu/Luxury Verde Marin Bleu Perfume Set.png`,
    slug: 'marin-bleu',
    cards: ['Marin Blue.webp', 'Marin Bleu.webp'],
  },
  {
    src: `${BASE}/Rexon/Luxury Verde Rexon Perfume Set.png`,
    slug: 'rexon',
    cards: ['Rexon.webp'],
  },
  {
    src: `${BASE}/Solver/Luxury Verde Solver Perfume Set.png`,
    slug: 'solver',
    cards: ['Solver.webp'],
  },
  {
    src: `${BASE}/Sultan Dore/Verde Sultan Dore Luxury Perfume Set.png`,
    slug: 'sultan-dore',
    cards: ['Sultan Dore.webp'],
  },
  {
    src: `${BASE}/Velor/Velor Verde Luxury Perfume Still Life.png`,
    slug: 'velor',
    cards: ['Velor.webp'],
  },
];

const W = 1086, H = 1448;

(async () => {
  for (const m of mapping) {
    if (!existsSync(m.src)) {
      console.error('MISSING SOURCE:', m.src);
      continue;
    }

    const galleryDir = path.join(DEST_BASE, m.slug);
    if (!existsSync(galleryDir)) mkdirSync(galleryDir, { recursive: true });

    const gallery1 = path.join(galleryDir, '1.webp');
    await sharp(m.src)
      .resize(W, H, { fit: 'cover', position: 'centre' })
      .webp({ quality: 85 })
      .toFile(gallery1);

    for (const card of m.cards) {
      const cardPath = path.join(DEST_BASE, card);
      await sharp(m.src)
        .resize(W, H, { fit: 'cover', position: 'centre' })
        .webp({ quality: 85 })
        .toFile(cardPath);
    }

    console.log(`✓ ${m.slug}: 1.webp + ${m.cards.join(', ')} updated (${W}x${H})`);
  }
  console.log('\nAll done!');
})();
