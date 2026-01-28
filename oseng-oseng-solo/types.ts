export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  category: 'utama' | 'vegetarian' | 'minuman' | 'camilan';
  image: string;
  isPopular?: boolean;
}

export interface Testimonial {
  id: number;
  name: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Article {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  image: string;
  author: string;
}

export interface GalleryItem {
  id: number;
  src: string;
  alt: string;
}