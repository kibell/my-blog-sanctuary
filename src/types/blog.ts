export interface Blog {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  category: string;
  imageUrl: string;
  createdAt: Date;
  isFeatured: boolean;
  readTime: number;
}

export type SortOption = 'newest' | 'oldest' | 'title-asc' | 'title-desc';

export const CATEGORIES = [
  'All',
  'Technology',
  'Lifestyle',
  'Travel',
  'Food',
  'Business',
  'Design'
] as const;

export type Category = typeof CATEGORIES[number];
