export type JewelleryCategory = "Mangalsutras" | "Bangles" | "Rings" | "Earrings" | "Necklaces" | "Chains";

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: JewelleryCategory;
  price: number;
  compareAtPrice: number;
  images: string[];
  description: string;
  material: string;
  colors: { name: string; hex: string; image: string }[];
  sizes: string[];
  badge?: string;
  isNew?: boolean;
};

const image = (id: string, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=88`;

export const products: Product[] = [
  {
    id: "mangalsutra-01", slug: "solitaire-bloom-mangalsutra", name: "Solitaire Bloom Mangalsutra", category: "Mangalsutras", price: 1299, compareAtPrice: 2199,
    images: [image("photo-1599643478518-a784e5dc4c8f"), image("photo-1611652022419-a9419f74343d"), image("photo-1617038220319-276d3cfab638")],
    description: "A delicate, modern heirloom with a luminous floral pendant and hand-finished black beads. Made for everyday meaning.", material: "18k gold-plated alloy · black glass beads",
    colors: [{ name: "Gold", hex: "#c29b52", image: image("photo-1599643478518-a784e5dc4c8f") }, { name: "Rose gold", hex: "#b97967", image: image("photo-1611652022419-a9419f74343d") }], sizes: ["16 in", "18 in", "20 in"], badge: "ARFA SIGNATURE",
  },
  {
    id: "mangalsutra-02", slug: "ahana-mangalsutra", name: "Ahana Mangalsutra", category: "Mangalsutras", price: 1499, compareAtPrice: 2499,
    images: [image("photo-1611652022419-a9419f74343d"), image("photo-1617038220319-276d3cfab638"), image("photo-1605100804763-247f67b3557e")],
    description: "An easy, graceful silhouette that pairs a fine chain with a softly sculpted centrepiece.", material: "18k gold-plated brass · black glass beads",
    colors: [{ name: "Antique gold", hex: "#a9874d", image: image("photo-1611652022419-a9419f74343d") }, { name: "Gold", hex: "#c29b52", image: image("photo-1599643478518-a784e5dc4c8f") }], sizes: ["16 in", "18 in", "20 in"], isNew: true,
  },
  {
    id: "mangalsutra-03", slug: "khushi-mangalsutra", name: "Khushi Mangalsutra", category: "Mangalsutras", price: 1199, compareAtPrice: 1899,
    images: [image("photo-1617038220319-276d3cfab638"), image("photo-1602173574767-37ac01994b2a"), image("photo-1599643478518-a784e5dc4c8f")],
    description: "A fine everyday chain with a bright, graceful pendant and the familiar warmth of black beads.", material: "Gold-tone alloy · black glass beads",
    colors: [{ name: "Classic gold", hex: "#ba944f", image: image("photo-1617038220319-276d3cfab638") }, { name: "Silver tone", hex: "#b5b2aa", image: image("photo-1602173574767-37ac01994b2a") }], sizes: ["16 in", "18 in", "20 in"],
  },
  {
    id: "bangle-01", slug: "anika-bangle-set", name: "Anika Bangle Set", category: "Bangles", price: 1699, compareAtPrice: 2799,
    images: [image("photo-1611652022419-a9419f74343d"), image("photo-1617038220319-276d3cfab638"), image("photo-1605100804763-247f67b3557e")],
    description: "A pair of fine, lightly textured bangles designed to catch the light with every gesture.", material: "18k gold-plated brass",
    colors: [{ name: "Warm gold", hex: "#c59d54", image: image("photo-1611652022419-a9419f74343d") }, { name: "Rose gold", hex: "#b97967", image: image("photo-1605100804763-247f67b3557e") }], sizes: ["2.4", "2.6", "2.8", "2.10"], badge: "SET OF 2",
  },
  {
    id: "bangle-02", slug: "rajshree-bangle-duo", name: "Rajshree Bangle Duo", category: "Bangles", price: 1899, compareAtPrice: 2999,
    images: [image("photo-1605100804763-247f67b3557e"), image("photo-1617038220319-276d3cfab638"), image("photo-1611652022419-a9419f74343d")],
    description: "Sleek open bangles with a minimal profile and a polished finish for day-to-evening wear.", material: "Gold-plated brass",
    colors: [{ name: "Gold", hex: "#c49b52", image: image("photo-1605100804763-247f67b3557e") }, { name: "Silver", hex: "#c2c0bb", image: image("photo-1617038220319-276d3cfab638") }], sizes: ["2.4", "2.6", "2.8", "2.10"], isNew: true,
  },
  {
    id: "ring-01", slug: "aurelia-stacking-rings", name: "Aurelia Stacking Rings", category: "Rings", price: 899, compareAtPrice: 1499,
    images: [image("photo-1605100804763-247f67b3557e"), image("photo-1573408301185-9146fe634ad0"), image("photo-1617038220319-276d3cfab638")],
    description: "A pair of delicate bands that look beautiful together and just as lovely worn alone.", material: "Gold-plated stainless steel",
    colors: [{ name: "Sunlit gold", hex: "#c49b52", image: image("photo-1605100804763-247f67b3557e") }, { name: "Silver", hex: "#c2c0bb", image: image("photo-1573408301185-9146fe634ad0") }], sizes: ["6", "7", "8", "9"], badge: "SET OF 2",
  },
  {
    id: "earring-01", slug: "tara-sculpted-hoops", name: "Tara Sculpted Hoops", category: "Earrings", price: 999, compareAtPrice: 1599,
    images: [image("photo-1535632066927-ab7c9ab60908"), image("photo-1617038220319-276d3cfab638"), image("photo-1611652022419-a9419f74343d")],
    description: "A softly sculpted hoop with just enough presence to make a simple look feel considered.", material: "18k gold-plated brass · hypoallergenic post",
    colors: [{ name: "Gold", hex: "#c49b52", image: image("photo-1535632066927-ab7c9ab60908") }, { name: "Silver", hex: "#bdbdb9", image: image("photo-1617038220319-276d3cfab638") }], sizes: ["One size"], isNew: true,
  },
  {
    id: "necklace-01", slug: "noor-pendant-necklace", name: "Noor Pendant Necklace", category: "Necklaces", price: 1599, compareAtPrice: 2499,
    images: [image("photo-1602173574767-37ac01994b2a"), image("photo-1599643478518-a784e5dc4c8f"), image("photo-1617038220319-276d3cfab638")],
    description: "A luminous little pendant on a fine chain, designed to sit close and layer beautifully.", material: "Gold-plated brass · cubic zirconia",
    colors: [{ name: "Gold", hex: "#c49b52", image: image("photo-1602173574767-37ac01994b2a") }, { name: "Rose gold", hex: "#b97967", image: image("photo-1599643478518-a784e5dc4c8f") }], sizes: ["16 in", "18 in", "20 in"], badge: "ARFA FAVOURITE",
  },
  {
    id: "chain-01", slug: "meher-gold-chain", name: "Meher Gold Chain", category: "Chains", price: 1299, compareAtPrice: 1999,
    images: [image("photo-1611591437281-460bfbe1220a"), image("photo-1599643478518-a784e5dc4c8f"), image("photo-1602173574767-37ac01994b2a")],
    description: "A delicate everyday chain with a subtle gleam and an easy, versatile length.", material: "Gold-plated stainless steel",
    colors: [{ name: "Gold", hex: "#c49b52", image: image("photo-1611591437281-460bfbe1220a") }, { name: "Silver", hex: "#bdbdb9", image: image("photo-1602173574767-37ac01994b2a") }], sizes: ["16 in", "18 in", "20 in"],
  },
];

export const categories: (JewelleryCategory | "All pieces")[] = ["All pieces", "Mangalsutras", "Bangles", "Rings", "Earrings", "Necklaces", "Chains"];

export function findProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function discountPercent(product: Product) {
  return Math.round((1 - product.price / product.compareAtPrice) * 100);
}
