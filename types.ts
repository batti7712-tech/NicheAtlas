
export type Language = 'EN' | 'DE' | 'IT' | 'ES' | 'FR' | 'RU' | 'HU' | 'RO' | 'SK';

export enum UserRole {
  OWNER = 'OWNER',
  ADMIN = 'ADMIN',
  EDITOR = 'EDITOR',
  AUTHOR = 'AUTHOR'
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
}

export interface Category {
  id: string;
  slug: string;
  name: Record<Language, string>;
  description: Record<Language, string>;
  icon: string;
  parentId?: string;
  featured: boolean;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: Record<Language, string>;
  excerpt: Record<Language, string>;
  content: Record<Language, string>;
  coverImage: string;
  categoryId: string;
  subCategoryId?: string;
  authorId: string;
  status: 'DRAFT' | 'PUBLISHED' | 'SCHEDULED';
  publishedAt: string;
  updatedAt: string;
  tags: string[];
  isPremium: boolean;
  viewCount: number;
  helpfulVotes: number;
  unhelpfulVotes: number;
}

export interface DigitalProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  fileUrl: string;
  category: string;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  interests: string[];
  isPremium: boolean;
  joinedAt: string;
}

export interface SiteSettings {
  primaryTagline: string;
  alternateTagline: string;
  primaryColor: string;
  secondaryColor: string;
  logo: string;
  affiliateDisclosure: string;
}
