// Edit this file to add, remove, or update your products.
// `price` is in cents (e.g. 4800 = $48.00). `image` can be any hosted image URL.
// `id` must be unique and stable — it's used as the Stripe line item reference.

const products = [
  {
    id: "df-001",
    name: "Current Tee",
    category: "Tops",
    price: 3800,
    image: "/products/placeholder-1.jpg",
    description: "Heavyweight cotton tee with a relaxed drape and dropped shoulder.",
  },
  {
    id: "df-002",
    name: "Undertow Hoodie",
    category: "Outerwear",
    price: 8800,
    image: "/products/placeholder-2.jpg",
    description: "Brushed fleece hoodie built for movement, garment-dyed for depth.",
  },
  {
    id: "df-003",
    name: "Eddy Track Pant",
    category: "Bottoms",
    price: 7200,
    image: "/products/placeholder-3.jpg",
    description: "Tapered track pant with a tonal side stripe and articulated knee.",
  },
  {
    id: "df-004",
    name: "Slipstream Jacket",
    category: "Outerwear",
    price: 14800,
    image: "/products/placeholder-4.jpg",
    description: "Lightweight shell jacket, water-resistant, packs into its own pocket.",
  },
  {
    id: "df-005",
    name: "Channel Long Sleeve",
    category: "Tops",
    price: 4600,
    image: "/products/placeholder-5.jpg",
    description: "Ribbed long sleeve with a mock neck and thumbhole cuffs.",
  },
  {
    id: "df-006",
    name: "Runoff Shorts",
    category: "Bottoms",
    price: 5200,
    image: "/products/placeholder-6.jpg",
    description: "Mid-length training shorts with a bonded waistband, no chafe.",
  },
];

export default products;

export function getProductById(id) {
  return products.find((p) => p.id === id);
}
