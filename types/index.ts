export type Status = 'published' | 'draft' | 'archived';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'editor' | 'viewer';
  status: 'active' | 'inactive';
  avatar?: string;
}

export interface StatCard {
  title: string;
  value: string | number;
  change: number; // percentage
  trend: 'up' | 'down' | 'neutral';
  icon: string; // Lucide icon name
}

export interface Service {
  id: string;
  title: string;
  // Localized fields
  title_la?: string;
  description_la?: string;
  details_la?: string[]; // Array of localized detail strings

  slug: string;
  tags?: string[]; // Shared tags
  details?: string[]; // Array of detail strings (EN)
  status: Status;
  description: string;
  updatedAt: string;
}

export interface Product {
  id: string;
  title: string;
  slug: string;
  price: number;
  status: Status;
  image: string;
  stock: number;
  updatedAt: string;
}

export interface Client {
  id: string;
  name: string;
  logo: string;
  status: 'active' | 'inactive';
  website: string;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  period: string;
  description: string;
}

export interface News {
  id: string;
  title: string;
  slug: string;
  category: string;
  tags: string[];
  status: Status;
  publishDate: string;
  author: User;
  viewCount: number;
  coverImage: string;
  youtubeUrl?: string; // For video embed
  content?: string; // HTML content
}

export interface ChartData {
  name: string;
  value: number;
}
