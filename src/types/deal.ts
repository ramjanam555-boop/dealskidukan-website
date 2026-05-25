export interface Deal {
  id: string;
  title: string;
  description: string;
  category: string;
  discount: string;
  price: string;
  originalPrice: string;
  image: string;
  link: string;
  platform: "amazon" | "flipkart" | "meesho" | "ajio" | "myntra" | "other";
  expiryDate: string;
  isFeatured: boolean;
  tags: string[];
  couponCode?: string;
}

export interface CategoryInfo {
  name: string;
  slug: string;
  icon: string;
  count: number;
}