export interface Book {
  id: string;
  title: string;
  author: string;
  category: string;
  price: number;
  originalPrice?: number;
  coverImage: string;
  description: string;
  pages: number;
  rating: number;
  reviewCount: number;
  bestseller?: boolean;
  featured?: boolean;
  publishedDate: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  bookCount: number;
}

export interface Review {
  id: string;
  bookId: string;
  userId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  date: string;
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  avatar: string;
  favorites: string[];
  library: string[];
  purchaseHistory: Purchase[];
}

export interface Purchase {
  id: string;
  bookId: string;
  date: string;
  price: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  content: string;
  rating: number;
}
