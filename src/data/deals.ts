import { Deal, CategoryInfo } from "@/types/deal";

export const categories: CategoryInfo[] = [
  { name: "Electronics", slug: "electronics", icon: "electronics", count: 12 },
  { name: "Fashion", slug: "fashion", icon: "fashion", count: 15 },
  { name: "Home & Kitchen", slug: "home-kitchen", icon: "home", count: 10 },
  { name: "Beauty & Health", slug: "beauty-health", icon: "beauty", count: 8 },
  { name: "Toys & Games", slug: "toys-games", icon: "games", count: 6 },
  { name: "Sports & Outdoors", slug: "sports-outdoors", icon: "sports", count: 5 },
  { name: "Books & Stationery", slug: "books-stationery", icon: "books", count: 4 },
  { name: "Groceries", slug: "groceries", icon: "groceries", count: 9 },
];

export const deals: Deal[] = [
  {
    id: "1",
    title: "boAt Rockerz 550 Wireless Headphones",
    description:
      "Premium wireless headphones with 60 hours playtime, active noise cancellation, and deep bass. Perfect for music lovers and daily commuters. Features quick charging with 10 minutes charge for 10 hours playback.",
    category: "electronics",
    discount: "65% OFF",
    price: "₹1,299",
    originalPrice: "₹3,999",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=400&fit=crop",
    link: "https://amzn.to/example1",
    platform: "amazon",
    expiryDate: "2026-06-15",
    isFeatured: true,
    tags: ["wireless", "headphones", "audio", "bluetooth", "loot", "today"],
    couponCode: "BOAT550",
  },
  {
    id: "2",
    title: "Puma Unisex Running Shoes",
    description:
      "Lightweight running shoes with cushioned sole and breathable mesh upper. Ideal for daily running and gym workouts. Available in multiple sizes and color variants.",
    category: "fashion",
    discount: "55% OFF",
    price: "₹1,499",
    originalPrice: "₹3,299",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop",
    link: "https://flipkart.com/example2",
    platform: "flipkart",
    expiryDate: "2026-06-10",
    isFeatured: true,
    tags: ["shoes", "running", "sports", "puma", "today"],
  },
  {
    id: "3",
    title: "Philips Air Fryer HD9252/90",
    description:
      "Digital air fryer with Rapid Air technology for crispy food with up to 90% less fat. 4.1 liter capacity, touch screen with 7 presets. Dishwasher safe parts included.",
    category: "home-kitchen",
    discount: "50% OFF",
    price: "₹3,299",
    originalPrice: "₹6,599",
    image: "https://images.unsplash.com/photo-1613971304164-50d1a2ff5a16?w=600&h=400&fit=crop",
    link: "https://amzn.to/example3",
    platform: "amazon",
    expiryDate: "2026-06-12",
    isFeatured: true,
    tags: ["kitchen", "appliance", "air-fryer", "healthy", "loot"],
    couponCode: "FRYPHILIPS",
  },
  {
    id: "4",
    title: "Mamaearth Onion Hair Oil - 250ml",
    description:
      "Natural hair oil with onion seed oil, bhringraj, and amla. Reduces hair fall and promotes new hair growth. Free from parabens, silicones, and mineral oil.",
    category: "beauty-health",
    discount: "40% OFF",
    price: "₹359",
    originalPrice: "₹599",
    image: "https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=600&h=400&fit=crop",
    link: "https://amzn.to/example4",
    platform: "amazon",
    expiryDate: "2026-06-18",
    isFeatured: false,
    tags: ["haircare", "natural", "onion oil", "mamaearth"],
  },
  {
    id: "5",
    title: "Sony PlayStation 5 Digital Edition",
    description:
      "Next-gen gaming console with lightning-fast SSD, ray tracing, and 3D audio. Experience breathtaking immersion with the new DualSense wireless controller.",
    category: "toys-games",
    discount: "15% OFF",
    price: "₹38,499",
    originalPrice: "₹45,299",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b2db7?w=600&h=400&fit=crop",
    link: "https://flipkart.com/example5",
    platform: "flipkart",
    expiryDate: "2026-06-30",
    isFeatured: true,
    tags: ["gaming", "console", "ps5", "sony", "loot", "flight"],
  },
  {
    id: "6",
    title: "Boldfit Yoga Mat with Straps",
    description:
      "Premium 6mm thick non-slip yoga mat with carrying straps. Double-sided texture, moisture resistant, and easy to clean. Perfect for yoga, pilates, and floor exercises.",
    category: "sports-outdoors",
    discount: "60% OFF",
    price: "₹399",
    originalPrice: "₹999",
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600&h=400&fit=crop",
    link: "https://amzn.to/example6",
    platform: "amazon",
    expiryDate: "2026-06-20",
    isFeatured: false,
    tags: ["yoga", "fitness", "mat", "exercise"],
    couponCode: "BOLDFIT60",
  },
  {
    id: "7",
    title: "Campus Sutra Men's Cotton Shirt",
    description:
      "Stylish men's slim fit cotton shirt perfect for casual and semi-formal occasions. Breathable fabric with spread collar and button cuffs.",
    category: "fashion",
    discount: "70% OFF",
    price: "₹299",
    originalPrice: "₹999",
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=400&fit=crop",
    link: "https://ajio.com/example7",
    platform: "ajio",
    expiryDate: "2026-06-08",
    isFeatured: false,
    tags: ["shirt", "men", "casual", "cotton", "loot", "today", "flight"],
  },
  {
    id: "8",
    title: "Classmate Notebooks Pack of 12",
    description:
      "Premium quality notebooks with 200 pages each, ruled. Soft cover with poly-wrapped packaging for protection. Ideal for school and college students.",
    category: "books-stationery",
    discount: "45% OFF",
    price: "₹329",
    originalPrice: "₹599",
    image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=600&h=400&fit=crop",
    link: "https://amzn.to/example8",
    platform: "amazon",
    expiryDate: "2026-06-25",
    isFeatured: false,
    tags: ["stationery", "notebooks", "school", "students"],
  },
  {
    id: "9",
    title: "Tata Sampann Unpolished Dal Bundle",
    description:
      "Combo pack of 5 unpolished dals (Toor, Chana, Masoor, Moong, Urad) - 1kg each. Direct from farms, no added chemicals or polish. Rich in protein and fiber.",
    category: "groceries",
    discount: "35% OFF",
    price: "₹459",
    originalPrice: "₹706",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e8ac?w=600&h=400&fit=crop",
    link: "https://flipkart.com/example9",
    platform: "flipkart",
    expiryDate: "2026-06-22",
    isFeatured: false,
    tags: ["groceries", "dals", "organic", "pulses"],
    couponCode: "TATADAL35",
  },
  {
    id: "10",
    title: "JBL Go 3 Portable Bluetooth Speaker",
    description:
      "Ultra-portable wireless speaker with bold bass and IP67 waterproof design. 5 hours playtime, Bluetooth 5.1. Available in vibrant colors.",
    category: "electronics",
    discount: "50% OFF",
    price: "₹1,499",
    originalPrice: "₹2,999",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&h=400&fit=crop",
    link: "https://amzn.to/example10",
    platform: "amazon",
    expiryDate: "2026-06-16",
    isFeatured: true,
    tags: ["speaker", "bluetooth", "portable", "jbl", "today", "flight"],
    couponCode: "JBLGO50",
  },
  {
    id: "11",
    title: "Lakme 9 to 5 CC Cream - 30g",
    description:
      "All-in-one CC cream with SPF 30 for natural coverage and sun protection. Evens skin tone and hides imperfections while moisturizing throughout the day.",
    category: "beauty-health",
    discount: "30% OFF",
    price: "₹280",
    originalPrice: "₹400",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&h=400&fit=crop",
    link: "https://myntra.com/example11",
    platform: "myntra",
    expiryDate: "2026-06-19",
    isFeatured: false,
    tags: ["makeup", "cream", "lakme", "skincare"],
  },
  {
    id: "12",
    title: "Prestige Induction Cooktop - 1600W",
    description:
      "Powerful induction cooktop with push-button controls, auto-pan detection, and anti-magnetic wall. 5 Indian menu options. 1 year manufacturer warranty.",
    category: "home-kitchen",
    discount: "40% OFF",
    price: "₹1,199",
    originalPrice: "₹1,999",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop",
    link: "https://amzn.to/example12",
    platform: "amazon",
    expiryDate: "2026-06-14",
    isFeatured: false,
    tags: ["kitchen", "appliance", "induction", "cooking", "today"],
  },
];

export function getDealById(id: string): Deal | undefined {
  return deals.find((d) => d.id === id);
}

export function getDealsByCategory(category: string): Deal[] {
  return deals.filter((d) => d.category === category);
}

export function getFeaturedDeals(): Deal[] {
  return deals.filter((d) => d.isFeatured);
}

export function searchDeals(query: string): Deal[] {
  const q = query.toLowerCase();
  return deals.filter(
    (d) =>
      d.title.toLowerCase().includes(q) ||
      d.description.toLowerCase().includes(q) ||
      d.category.toLowerCase().includes(q) ||
      d.tags.some((t) => t.toLowerCase().includes(q))
  );
}

export function getRelatedDeals(id: string, limit: number = 3): Deal[] {
  const deal = getDealById(id);
  if (!deal) return [];
  return deals
    .filter((d) => d.id !== id && d.category === deal.category)
    .slice(0, limit);
}