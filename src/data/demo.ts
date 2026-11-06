// ==============================================================================
// KEEP THE FASHION CENTRE by YAS — DEMO FIXTURES
// All content in this file is SAMPLE DATA for the prototype.
// It is clearly labelled DEMO in the UI and can be replaced by real
// Supabase data later without touching page components' structure.
// ==============================================================================

export type FashionTheme =
  | 'Coquette'
  | 'Fairycore'
  | 'Gothic Cute'
  | 'Dark Academia'
  | 'Y2K'
  | 'Minimalist'
  | 'Cottagecore'
  | 'Vintage';

export interface ThemeStyle {
  label: FashionTheme;
  chip: string; // tailwind classes for filter chip
  accent: string; // tailwind text color for badges
  gradient: string; // card gradient
  blurb: string;
}

export const THEMES: ThemeStyle[] = [
  { label: 'Coquette', chip: 'bg-kfc-cherry/15 text-kfc-berry border-kfc-rose/30', accent: 'text-kfc-berry', gradient: 'from-kfc-rose/25 via-pink-400/15 to-fuchsia-500/20', blurb: 'Bows, ribbons & romantic fluff' },
  { label: 'Fairycore', chip: 'bg-violet-500/15 text-violet-700 border-violet-400/30', accent: 'text-violet-700', gradient: 'from-violet-500/25 via-purple-400/15 to-indigo-500/20', blurb: 'Soft, ethereal & storybook' },
  { label: 'Gothic Cute', chip: 'bg-fuchsia-500/15 text-fuchsia-700 border-fuchsia-400/30', accent: 'text-fuchsia-700', gradient: 'from-fuchsia-600/25 via-purple-500/15 to-zinc-700/30', blurb: 'Dark romance, playful edge' },
  { label: 'Dark Academia', chip: 'bg-kfc-cherry/15 text-kfc-berry border-kfc-cherry/30', accent: 'text-kfc-berry', gradient: 'from-kfc-cherry/25 via-yellow-900/20 to-stone-700/30', blurb: 'Scholarly layers & old libraries' },
  { label: 'Y2K', chip: 'bg-cyan-500/15 text-cyan-700 border-cyan-400/30', accent: 'text-cyan-700', gradient: 'from-cyan-500/25 via-sky-400/15 to-blue-500/20', blurb: 'Chrome, butterflies & futurism' },
  { label: 'Minimalist', chip: 'bg-stone-500/15 text-kfc-plumsoft border-stone-400/30', accent: 'text-kfc-plumsoft', gradient: 'from-stone-500/20 via-neutral-500/10 to-zinc-600/20', blurb: 'Clean lines, quiet luxury' },
  { label: 'Cottagecore', chip: 'bg-lime-600/15 text-lime-700 border-lime-500/30', accent: 'text-lime-700', gradient: 'from-lime-600/20 via-emerald-700/15 to-kfc-cherry/20', blurb: 'Florals, linen & meadow days' },
  { label: 'Vintage', chip: 'bg-orange-600/15 text-orange-700 border-orange-500/30', accent: 'text-orange-700', gradient: 'from-orange-600/25 via-kfc-cherry/15 to-kfc-rose/20', blurb: 'Retro silhouettes & nostalgia' },
];

export function themeStyle(theme: FashionTheme): ThemeStyle {
  return THEMES.find((t) => t.label === theme) ?? THEMES[5];
}

export interface DemoDesigner {
  id: string;
  name: string;
  brand: string;
  tagline: string;
  bio: string;
  location: string;
  specialties: string[];
  themes: FashionTheme[];
  rating: number;
  piecesCount: number;
  startingPrice: number;
  isStudent: boolean;
  isVerified: boolean;
  gradient: string; // avatar gradient
  emoji: string;
}

export interface DemoDesign {
  id: string;
  designerId: string;
  title: string;
  description: string;
  theme: FashionTheme;
  price: number;
  garment: string;
  gradient: string; // placeholder visual
  emoji: string;
  likes: number;
  isCustomisable: boolean;
}

export const DEMO_DESIGNERS: DemoDesigner[] = [
  {
    id: 'd1', name: 'Ananya Iyer', brand: 'Atelier Ruffle', tagline: 'Sugar & starch, stitched with love',
    bio: 'Fashion student specialising in coquette and cottagecore silhouettes. Every piece starts as a hand-drawn croquis before a single stitch.',
    location: 'Chennai', specialties: ['Bows & Ruffles', 'Smocked Dresses', 'Lace Trim'],
    themes: ['Coquette', 'Cottagecore'], rating: 4.9, piecesCount: 34, startingPrice: 1800,
    isStudent: true, isVerified: true, gradient: 'from-kfc-rose to-pink-600', emoji: '🎀',
  },
  {
    id: 'd2', name: 'Meher Kapoor', brand: 'Moonpetal Studio', tagline: 'Garments that feel like a daydream',
    bio: 'Independent designer crafting ethereal fairycore and romantic vintage pieces from sustainable fabrics and vintage trims.',
    location: 'Jaipur', specialties: ['Fairycore Gowns', 'Corsetry', 'Embroidery'],
    themes: ['Fairycore', 'Vintage'], rating: 4.8, piecesCount: 27, startingPrice: 3200,
    isStudent: false, isVerified: true, gradient: 'from-violet-400 to-indigo-600', emoji: '🧚',
  },
  {
    id: 'd3', name: 'Zoya Sheikh', brand: 'Nocturne Atelier', tagline: 'Dark romance, lace & thorns',
    bio: 'Gothic-cute specialist blending Victorian lace, velvet and playful hardware. Think doll-like silhouettes with an edge.',
    location: 'Mumbai', specialties: ['Velvet Corsets', 'Lace Gloves', 'Platform Boots styling'],
    themes: ['Gothic Cute', 'Dark Academia'], rating: 4.7, piecesCount: 19, startingPrice: 4500,
    isStudent: false, isVerified: true, gradient: 'from-fuchsia-500 to-purple-800', emoji: '🖤',
  },
  {
    id: 'd4', name: 'Rhea Menon', brand: 'The Common Room', tagline: 'Oxford tweed & midnight oil',
    bio: 'Dark academia menswear-inspired womenswear — tailored blazers, pleated skirts and wool knits with scholarly charm.',
    location: 'Pune', specialties: ['Tailoring', 'Wool Knits', 'Pleated Skirts'],
    themes: ['Dark Academia', 'Minimalist'], rating: 4.9, piecesCount: 22, startingPrice: 2800,
    isStudent: true, isVerified: false, gradient: 'from-kfc-cherry to-yellow-800', emoji: '📚',
  },
  {
    id: 'd5', name: 'Kiara Nair', brand: 'Chrome Garden', tagline: 'Y2K maximalism, zero apologies',
    bio: 'Upcycling vintage Y2K finds into one-of-a-kind statement pieces — metallics, butterflies, low-rise everything.',
    location: 'Bengaluru', specialties: ['Upcycled Denim', 'Metallic Fabrics', 'Statement Sets'],
    themes: ['Y2K', 'Vintage'], rating: 4.6, piecesCount: 15, startingPrice: 1500,
    isStudent: false, isVerified: false, gradient: 'from-cyan-400 to-blue-600', emoji: '🦋',
  },
  {
    id: 'd6', name: 'Sara D\'Souza', brand: 'Field & Fern', tagline: 'Slow fashion from the meadow',
    bio: 'Cottagecore and minimalist essentials in handloom cotton and linen. Natural dyes, zero waste pattern cutting.',
    location: 'Goa', specialties: ['Handloom Cotton', 'Linen Dresses', 'Natural Dye'],
    themes: ['Cottagecore', 'Minimalist'], rating: 5.0, piecesCount: 31, startingPrice: 2200,
    isStudent: false, isVerified: true, gradient: 'from-lime-500 to-emerald-700', emoji: '🌿',
  },
];

export const DEMO_DESIGNS: DemoDesign[] = [
  // Coquette
  { id: 'g1', designerId: 'd1', title: 'Strawberry Milk Corset Top', description: 'Smocked bodice with layered tulle skirt panels and a satin bow at the back. Comes with a matching choker.', theme: 'Coquette', price: 2400, garment: 'Corset Set', gradient: 'from-kfc-rose via-pink-300 to-kfc-rose', emoji: '🎀', likes: 342, isCustomisable: true },
  { id: 'g2', designerId: 'd1', title: 'Garden Party Pinafore', description: 'Bias-cut linen pinafore with scalloped apron pockets and daisy embroidery along the hem.', theme: 'Coquette', price: 2100, garment: 'Pinafore Dress', gradient: 'from-pink-200 via-kfc-rose to-red-200', emoji: '🌼', likes: 198, isCustomisable: true },
  // Fairycore
  { id: 'g3', designerId: 'd2', title: 'Moonlight Tulle Gown', description: 'Floor-length layered tulle with scattered beadwork that catches light like fireflies. Fully lined.', theme: 'Fairycore', price: 8900, garment: 'Evening Gown', gradient: 'from-violet-300 via-purple-200 to-indigo-300', emoji: '✨', likes: 512, isCustomisable: false },
  { id: 'g4', designerId: 'd2', title: 'Petal Wrap Blouse', description: 'Petal-tier sleeves in organza with a corset-laced back. Pairs beautifully with high-waisted denim.', theme: 'Fairycore', price: 1800, garment: 'Blouse', gradient: 'from-fuchsia-200 via-pink-200 to-violet-200', emoji: '🌸', likes: 267, isCustomisable: true },
  // Gothic Cute
  { id: 'g5', designerId: 'd3', title: 'Velvet Heart Corset', description: 'Structured velvet corset with heart-shaped cutout, lace-up front and antique brass hardware.', theme: 'Gothic Cute', price: 4200, garment: 'Corset', gradient: 'from-fuchsia-700 via-purple-800 to-zinc-800', emoji: '🖤', likes: 431, isCustomisable: false },
  { id: 'g6', designerId: 'd3', title: 'Lace Mourning Gloves', description: 'Elbow-length lace gloves with scalloped cuffs — gothic doll aesthetic, hand-finished seams.', theme: 'Gothic Cute', price: 950, garment: 'Accessories', gradient: 'from-purple-900 via-fuchsia-900 to-black', emoji: '🕸️', likes: 156, isCustomisable: false },
  // Dark Academia
  { id: 'g7', designerId: 'd4', title: 'Raven Tweed Blazer', description: 'Oversized double-breasted blazer in charcoal herringbone tweed with leather elbow patches.', theme: 'Dark Academia', price: 5600, garment: 'Blazer', gradient: 'from-stone-700 via-kfc-cherry to-zinc-800', emoji: '🦅', likes: 289, isCustomisable: true },
  { id: 'g8', designerId: 'd4', title: 'Library Pleated Skirt', description: 'Knife-pleated wool skirt in oxblood plaid with hidden side adjusters. Sizes XS–XL.', theme: 'Dark Academia', price: 3200, garment: 'Skirt', gradient: 'from-red-900 via-kfc-cherry to-stone-800', emoji: '📖', likes: 174, isCustomisable: true },
  // Y2K
  { id: 'g9', designerId: 'd5', title: 'Chrome Butterfly Top', description: 'Cropped metallic camisole with 3D butterfly appliqués and tiny chain straps. Y2K maximalist.', theme: 'Y2K', price: 2600, garment: 'Top', gradient: 'from-cyan-300 via-sky-300 to-blue-400', emoji: '🦋', likes: 378, isCustomisable: false },
  { id: 'g10', designerId: 'd5', title: 'Low-Rise Cargo Set', description: 'Upcycled denim cargo set with butterfly patches, studded belt loops and mesh panel inserts.', theme: 'Y2K', price: 4800, garment: 'Denim Set', gradient: 'from-blue-400 via-indigo-400 to-violet-400', emoji: '👖', likes: 245, isCustomisable: true },
  // Minimalist
  { id: 'g11', designerId: 'd6', title: 'Cloud Linen Shirt', description: 'Boxy organic-cotton shirt in unbleached linen. Mother-of-pearl buttons, dropped shoulders.', theme: 'Minimalist', price: 1900, garment: 'Shirt', gradient: 'from-stone-300 via-neutral-300 to-zinc-300', emoji: '🤍', likes: 203, isCustomisable: true },
  { id: 'g12', designerId: 'd6', title: 'Field Wrap Dress', description: 'Bias-cut wrap dress in sage handloom cotton with side tie detail. Machine washable.', theme: 'Minimalist', price: 3500, garment: 'Wrap Dress', gradient: 'from-lime-200 via-emerald-200 to-stone-300', emoji: '🌿', likes: 318, isCustomisable: true },
  // Cottagecore
  { id: 'g13', designerId: 'd6', title: 'Meadow Sundress', description: 'Smocked sundress with pressed-flower embroidery and puff sleeves. Fully lined in cotton.', theme: 'Cottagecore', price: 2800, garment: 'Sundress', gradient: 'from-lime-300 via-emerald-300 to-kfc-cherry', emoji: '🌻', likes: 456, isCustomisable: true },
  { id: 'g14', designerId: 'd1', title: 'Daisy Chain Midi', description: 'Tiered midi skirt with hand-stitched daisy chain trim and adjustable waist ties.', theme: 'Cottagecore', price: 2400, garment: 'Midi Skirt', gradient: 'from-yellow-200 via-lime-200 to-green-200', emoji: '🌼', likes: 187, isCustomisable: true },
  // Vintage
  { id: 'g15', designerId: 'd5', title: 'Disco Denim Jacket', description: 'Upcycled 90s denim jacket with foil polka-dot print and pearl snap buttons.', theme: 'Vintage', price: 3900, garment: 'Jacket', gradient: 'from-orange-400 via-kfc-cherry to-yellow-300', emoji: '🪩', likes: 334, isCustomisable: false },
  { id: 'g16', designerId: 'd2', title: 'Retro Floral Maxi', description: '1970s-inspired maxi dress in muted floral crepe with flutter sleeves and side pockets.', theme: 'Vintage', price: 4400, garment: 'Maxi Dress', gradient: 'from-kfc-rose via-orange-300 to-kfc-cherry', emoji: '💐', likes: 298, isCustomisable: true },
  // Extra fillers across themes
  { id: 'g17', designerId: 'd3', title: 'Plaid Granny Cardigan', description: 'Oversized granny cardigan in red plaid flannel with pearl buttons — gothic meets cozy.', theme: 'Gothic Cute', price: 2200, garment: 'Cardigan', gradient: 'from-red-800 via-fuchsia-900 to-zinc-800', emoji: '🧶', likes: 265, isCustomisable: true },
  { id: 'g18', designerId: 'd4', title: 'Ivory Oxford Shirt', description: 'Crisp oversized oxford shirt with detachable collar and monogramming option.', theme: 'Dark Academia', price: 1700, garment: 'Shirt', gradient: 'from-kfc-cherry via-stone-200 to-zinc-300', emoji: '🎓', likes: 221, isCustomisable: true },
];

export function designsByDesigner(designerId: string): DemoDesign[] {
  return DEMO_DESIGNS.filter((d) => d.designerId === designerId);
}

export function designerById(id: string): DemoDesigner | undefined {
  return DEMO_DESIGNERS.find((d) => d.id === id);
}

// ------------------------------------------------------------------------------
// DEMO marketplace requests (shown alongside real DB requests, labelled DEMO)
// ------------------------------------------------------------------------------
export interface DemoRequest {
  id: string;
  title: string;
  description: string;
  theme: FashionTheme;
  budget: number;
  deadline: string;
  quotesCount: number;
  isDemo: true;
}

export const DEMO_REQUESTS: DemoRequest[] = [
  { id: 'r1', title: 'Coquette picnic set for a birthday shoot', description: 'Need a coquette-style dress and matching cardigan in pinks/cream. Prefer smocking and tulle details. Budget flexible for quality fabric.', theme: 'Coquette', budget: 8000, deadline: '2026-11-20', quotesCount: 4, isDemo: true },
  { id: 'r2', title: 'Dark academia blazer for college fest', description: 'Oversized tweed blazer with elbow patches, sizes M. Need it before the literature fest on Dec 5.', theme: 'Dark Academia', budget: 5000, deadline: '2026-12-01', quotesCount: 2, isDemo: true },
  { id: 'r3', title: 'Y2K concert outfit — metallic everything', description: 'Crop top + cargo pants set in metallics/chrome. Butterfly motifs welcome. Budget is tight but love bold ideas.', theme: 'Y2K', budget: 3500, deadline: '2026-11-28', quotesCount: 6, isDemo: true },
  { id: 'r4', title: 'Minimalist capsule wardrobe basics', description: 'Three pieces: linen shirt, wrap dress, straight trousers in neutral tones. Natural fabrics preferred.', theme: 'Minimalist', budget: 9000, deadline: '2026-12-10', quotesCount: 1, isDemo: true },
];

// ------------------------------------------------------------------------------
// DEMO orders for the tracking page (labelled DEMO)
// ------------------------------------------------------------------------------
export interface DemoOrder {
  id: string;
  title: string;
  designerName: string;
  stage: 'FABRIC_SOURCING' | 'CUTTING' | 'STITCHING' | 'TRIAL_FITTING' | 'DISPATCHED' | 'DELIVERED';
  total: number;
  stageIndex: number; // 0-5
  isDemo: true;
}

export const STAGE_LABELS = ['Fabric Sourcing', 'Cutting', 'Stitching', 'Trial Fitting', 'Dispatched', 'Delivered'] as const;

export const DEMO_ORDERS: DemoOrder[] = [
  { id: 'o1', title: 'Strawberry Milk Corset Set', designerName: 'Atelier Ruffle', stage: 'STITCHING', total: 2400, stageIndex: 2, isDemo: true },
  { id: 'o2', title: 'Raven Tweed Blazer', designerName: 'The Common Room', stage: 'CUTTING', total: 5600, stageIndex: 1, isDemo: true },
  { id: 'o3', title: 'Meadow Sundress', designerName: 'Field & Fern', stage: 'DELIVERED', total: 2800, stageIndex: 5, isDemo: true },
];

// ------------------------------------------------------------------------------
// DEMO wardrobe items
// ------------------------------------------------------------------------------
export interface DemoWardrobeItem {
  id: string;
  name: string;
  category: 'Owned' | 'Wishlist';
  theme: FashionTheme;
  note: string;
  gradient: string;
  emoji: string;
}

export const DEMO_WARDROBE: DemoWardrobeItem[] = [
  { id: 'w1', name: 'Vintage floral midi dress', category: 'Owned', theme: 'Vintage', note: 'Thrifted — fits perfectly', gradient: 'from-orange-300 to-kfc-rose', emoji: '👗' },
  { id: 'w2', name: 'Oversized band tee', category: 'Owned', theme: 'Y2K', note: 'Pairs with everything', gradient: 'from-cyan-300 to-blue-400', emoji: '👕' },
  { id: 'w3', name: 'Plaid wool skirt', category: 'Owned', theme: 'Dark Academia', note: 'Library-core essential', gradient: 'from-red-800 to-kfc-cherry', emoji: '🧣' },
  { id: 'w4', name: 'Coquette corset top', category: 'Wishlist', theme: 'Coquette', note: 'Want the strawberry milk one', gradient: 'from-kfc-rose to-pink-400', emoji: '🎀' },
  { id: 'w5', name: 'Fairycore tulle skirt', category: 'Wishlist', theme: 'Fairycore', note: 'For garden parties', gradient: 'from-violet-300 to-fuchsia-300', emoji: '🧚' },
  { id: 'w6', name: 'Linen wrap dress', category: 'Wishlist', theme: 'Minimalist', note: 'Summer staple', gradient: 'from-stone-300 to-lime-200', emoji: '🌿' },
];

// ------------------------------------------------------------------------------
// Quiz archetypes
// ------------------------------------------------------------------------------
export interface QuizResult {
  theme: FashionTheme;
  title: string;
  description: string;
  emoji: string;
  gradient: string;
}

export const QUIZ_RESULTS: Record<FashionTheme, QuizResult> = {
  Coquette: { theme: 'Coquette', title: 'The Romantic Dreamer', description: 'You love bows, lace and looking like the heroine of a romance novel. Your wardrobe is soft, sweet and unapologetically feminine.', emoji: '🎀', gradient: 'from-kfc-rose to-pink-600' },
  Fairycore: { theme: 'Fairycore', title: 'The Storybook Sprite', description: 'Mushrooms, moonlight and tulle — you dress like a forest fairy who wandered into a boutique. Ethereal layers are your love language.', emoji: '🧚', gradient: 'from-violet-400 to-indigo-600' },
  'Gothic Cute': { theme: 'Gothic Cute', title: 'The Dark Romantic', description: 'Velvet, lace and a little menace. You mix doll-like sweetness with edge — cute but never boring.', emoji: '🖤', gradient: 'from-fuchsia-600 to-purple-800' },
  'Dark Academia': { theme: 'Dark Academia', title: 'The Midnight Scholar', description: 'Tweed, turtlenecks and old libraries. You dress like the most interesting person in a 19th-century novel.', emoji: '📚', gradient: 'from-kfc-cherry to-yellow-900' },
  Y2K: { theme: 'Y2K', title: 'The Chrome Kid', description: 'Metallics, butterflies and fearless maximalism. Y2K isn\'t a trend for you — it\'s a lifestyle.', emoji: '🦋', gradient: 'from-cyan-400 to-blue-600' },
  Minimalist: { theme: 'Minimalist', title: 'The Quiet Minimalist', description: 'Clean lines, natural fabrics, zero noise. You believe less is infinitely more — and your closet proves it.', emoji: '🤍', gradient: 'from-stone-400 to-zinc-600' },
  Cottagecore: { theme: 'Cottagecore', title: 'The Meadow Romantic', description: 'Florals, linen and golden hour. You dress like the cottagecore protagonist of a pastoral novel.', emoji: '🌻', gradient: 'from-lime-500 to-emerald-700' },
  Vintage: { theme: 'Vintage', title: 'The Retro Curator', description: 'You find the best pieces in thrift stores and reimagine them. Nostalgia is your design principle.', emoji: '🪩', gradient: 'from-orange-500 to-kfc-cherry' },
};
