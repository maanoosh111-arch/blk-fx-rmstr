import blackCoffeeImg from '../assets/images/black_coffee.png';
import mixCoffeeImg from '../assets/images/mix_coffee.png';
import blueSmoothieImg from '../assets/images/blue_smoothie.png';
import brownieMilkshakeImg from '../assets/images/brownie_milkshake.png';
import cinaponWhiteImg from '../assets/images/cinapon_white.png';
import sinaponButterImg from '../assets/images/sinapon_butter.png';
import { Product, ProductCategory } from '../types';

export const SPREADSHEET_ID = '19yyIMKuex2f6KIT2Q-X7mOZOJCWIL7CvW-UlPf3ZrfU';

export interface SheetTabConfig {
  category: ProductCategory;
  gid: string;
}

export const SHEET_TABS: SheetTabConfig[] = [
  { category: 'Hot', gid: '0' },
  { category: 'Cold', gid: '1399998156' },
  { category: 'Desserts', gid: '707049732' },
];

export const CURRENCY_LABEL = 'EGP';

const LOCAL_IMAGE_BY_URL: Record<string, string> = {
  'https://res.cloudinary.com/h74mxqsb/image/upload/v1795356136/ckaecofee_ttayyg.png': blackCoffeeImg,
  'https://res.cloudinary.com/h74mxqsb/image/upload/v1795356143/cofeee-1_uiwevk.png': mixCoffeeImg,
  'https://res.cloudinary.com/h74mxqsb/image/upload/v1795356141/blue_hsaske_w3zo1o.png': blueSmoothieImg,
  'https://res.cloudinary.com/h74mxqsb/image/upload/v1795356134/brown_shasle_akcps1.png': brownieMilkshakeImg,
  'https://res.cloudinary.com/h74mxqsb/image/upload/v1795356140/whti3ecinsa_po_ouxqgj.png': cinaponWhiteImg,
  'https://res.cloudinary.com/h74mxqsb/image/upload/v1795356143/cinsa_po_yujhzz.png': sinaponButterImg,
};

interface PalettePreset {
  ground: string;
  ink: string;
  tagline: string;
  note: string;
}

const PALETTE_CYCLE: PalettePreset[] = [
  {
    ground: '#C9421E',
    ink: '#FFF6EA',
    tagline: 'Hot pour',
    note: 'Rich espresso meets warm brownie and a thick ribbon of dark chocolate sauce.',
  },
  {
    ground: '#F2A922',
    ink: '#2B1800',
    tagline: 'House mix',
    note: 'Velvety roasted coffee topped with golden basbosa and generous chocolate drizzle.',
  },
  {
    ground: '#3A46A3',
    ink: '#FFF6EA',
    tagline: 'Chilled blend',
    note: 'Bright chilled raspberry blitzed over crushed ice for a sharp, cooling sip.',
  },
  {
    ground: '#5E3826',
    ink: '#FFF6EA',
    tagline: 'Thick shake',
    note: 'Cold milk spun with basbosa, fudgy brownie pieces, and silky white chocolate.',
  },
  {
    ground: '#F07C8E',
    ink: '#3E0E1A',
    tagline: 'Warm bake',
    note: 'Soft swirled cinnamon pastry drenched in glossy, velvety white chocolate sauce.',
  },
  {
    ground: '#549E52',
    ink: '#0C2E12',
    tagline: 'Golden layer',
    note: 'Crisp laminated cinnamon pastry filled with rich milked butter cream.',
  },
];

const PALETTE_BY_NAME: Record<string, PalettePreset> = {
  'black coffee': PALETTE_CYCLE[0],
  'mix coffee': PALETTE_CYCLE[1],
  'blue smoothie': PALETTE_CYCLE[2],
  'brownie milk shake': PALETTE_CYCLE[3],
  'cinapon white chocolate': PALETTE_CYCLE[4],
  'sinapon butter': PALETTE_CYCLE[5],
};

// Exact snapshot from spreadsheet 19yyIMKuex2f6KIT2Q-X7mOZOJCWIL7CvW-UlPf3ZrfU
export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'hot-black-coffee',
    name: 'Black Coffee',
    price: 119,
    description: 'Coffee + Brownie + Chocolate Sauce',
    category: 'Hot',
    imageUrl: blackCoffeeImg,
    fallbackImageUrl:
      'https://res.cloudinary.com/h74mxqsb/image/upload/v1795356136/ckaecofee_ttayyg.png',
    ...PALETTE_CYCLE[0],
  },
  {
    id: 'hot-mix-coffee',
    name: 'Mix Coffee',
    price: 119,
    description: 'Coffee + Basbosa + Chocolate Sauce',
    category: 'Hot',
    imageUrl: mixCoffeeImg,
    fallbackImageUrl:
      'https://res.cloudinary.com/h74mxqsb/image/upload/v1795356143/cofeee-1_uiwevk.png',
    ...PALETTE_CYCLE[1],
  },
  {
    id: 'cold-blue-smoothie',
    name: 'Blue Smoothie',
    price: 150,
    description: 'Rosberry + Ice + Sugar',
    category: 'Cold',
    imageUrl: blueSmoothieImg,
    fallbackImageUrl:
      'https://res.cloudinary.com/h74mxqsb/image/upload/v1795356141/blue_hsaske_w3zo1o.png',
    ...PALETTE_CYCLE[2],
  },
  {
    id: 'cold-brownie-milk-shake',
    name: 'Brownie Milk Shake',
    price: 199,
    description: 'Milk + Basbosa + Brownie + White Choco',
    category: 'Cold',
    imageUrl: brownieMilkshakeImg,
    fallbackImageUrl:
      'https://res.cloudinary.com/h74mxqsb/image/upload/v1795356134/brown_shasle_akcps1.png',
    ...PALETTE_CYCLE[3],
  },
  {
    id: 'desserts-cinapon-white-chocolate',
    name: 'Cinapon White Chocolate',
    price: 199,
    description: 'Cinapon + White Choco Sauce',
    category: 'Desserts',
    imageUrl: cinaponWhiteImg,
    fallbackImageUrl:
      'https://res.cloudinary.com/h74mxqsb/image/upload/v1795356140/whti3ecinsa_po_ouxqgj.png',
    ...PALETTE_CYCLE[4],
  },
  {
    id: 'desserts-sinapon-butter',
    name: 'Sinapon Butter',
    price: 199,
    description: 'Cinapon + Milked Butter',
    category: 'Desserts',
    imageUrl: sinaponButterImg,
    fallbackImageUrl:
      'https://res.cloudinary.com/h74mxqsb/image/upload/v1795356143/cinsa_po_yujhzz.png',
    ...PALETTE_CYCLE[5],
  },
];

export const FEATURED_IMAGES = {
  blackCoffee: blackCoffeeImg,
  mixCoffee: mixCoffeeImg,
  blueSmoothie: blueSmoothieImg,
  brownieMilkshake: brownieMilkshakeImg,
  cinaponWhite: cinaponWhiteImg,
  sinaponButter: sinaponButterImg,
};

function parseCsvRows(csvText: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < csvText.length; i++) {
    const ch = csvText[i];
    const next = csvText[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        row.push(field.trim());
        field = '';
      } else if (ch === '\r' && next === '\n') {
        row.push(field.trim());
        if (row.some((c) => c.length > 0)) rows.push(row);
        row = [];
        field = '';
        i++;
      } else if (ch === '\n' || ch === '\r') {
        row.push(field.trim());
        if (row.some((c) => c.length > 0)) rows.push(row);
        row = [];
        field = '';
      } else {
        field += ch;
      }
    }
  }

  row.push(field.trim());
  if (row.some((c) => c.length > 0)) rows.push(row);
  return rows;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function parseTabCsv(
  csvText: string,
  category: ProductCategory,
  startIndex: number
): Product[] {
  const rows = parseCsvRows(csvText);
  if (rows.length < 2) return [];

  const header = rows[0].map((h) => h.toLowerCase());
  const nameIdx = header.findIndex((h) => h.includes('product') || h.includes('name'));
  const priceIdx = header.findIndex((h) => h.includes('price'));
  const descIdx = header.findIndex((h) => h.includes('description') || h.includes('desc'));
  const imgIdx = header.findIndex((h) => h.includes('primary image') || h.includes('image'));

  if (nameIdx === -1) return [];

  const seenSlugs = new Map<string, number>();
  const parsed: Product[] = [];
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    const name = (r[nameIdx] ?? '').trim();
    if (!name) continue;

    const rawPrice = (r[priceIdx] ?? '').replace(/[^0-9.]/g, '');
    const price = Number.parseFloat(rawPrice);
    const description = (r[descIdx] ?? '').trim();
    const remoteImage = (r[imgIdx] ?? '').trim();
    const localImage = LOCAL_IMAGE_BY_URL[remoteImage];

    const preset =
      PALETTE_BY_NAME[name.toLowerCase()] ??
      PALETTE_CYCLE[(startIndex + parsed.length) % PALETTE_CYCLE.length];

    const baseId = `${category.toLowerCase()}-${slugify(name)}`;
    const dupCount = seenSlugs.get(baseId) ?? 0;
    seenSlugs.set(baseId, dupCount + 1);
    const id = dupCount === 0 ? baseId : `${baseId}-${dupCount}`;

    parsed.push({
      id,
      name,
      price: Number.isFinite(price) ? price : 0,
      description,
      category,
      imageUrl: localImage ?? remoteImage,
      fallbackImageUrl: remoteImage || localImage,
      ground: preset.ground,
      ink: preset.ink,
      tagline: preset.tagline,
      note: preset.note,
    });
  }

  return parsed;
}

export async function fetchProductsFromSpreadsheet(): Promise<Product[]> {
  const allProducts: Product[] = [];

  const results = await Promise.all(
    SHEET_TABS.map(async (tab) => {
      const url = `https://docs.google.com/spreadsheets/d/${SPREADSHEET_ID}/gviz/tq?tqx=out:csv&gid=${tab.gid}`;
      const res = await fetch(url, { cache: 'no-store' });
      if (!res.ok) {
        throw new Error(`Failed to load ${tab.category} tab (${res.status})`);
      }
      const csv = await res.text();
      return { category: tab.category, csv };
    })
  );

  for (const result of results) {
    const tabItems = parseTabCsv(result.csv, result.category, allProducts.length);
    allProducts.push(...tabItems);
  }

  if (allProducts.length === 0) {
    throw new Error('Spreadsheet returned no products');
  }

  return allProducts;
}

export function formatPrice(price: number): string {
  const formatted = Number.isInteger(price) ? price.toString() : price.toFixed(2);
  return `${formatted} ${CURRENCY_LABEL}`;
}
