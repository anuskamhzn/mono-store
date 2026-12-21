export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  description: string;
  images: string[];
  category: string;
  sizes?: string[];
  isNew?: boolean;
  isFeatured?: boolean;
}