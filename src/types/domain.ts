import type { Locale } from '@/lib/locales';

export interface MenuTier {
  id: string;
  title: string;
  subtitle: string;
  guests: string;
  highlights: string[];
  note: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  occasion: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface GalleryItem {
  id: string;
  category: 'plating' | 'setup' | 'moments';
  title: string;
  description: string;
  image: string;
}

export interface HeroImage {
  src: string;
  alt: string;
}

export interface BookingRequest {
  name: string;
  email: string;
  phone: string;
  preferredLanguage: Locale;
  dateFlexibility: string;
  location: string;
  guestCount: number;
  occasionType: string;
  dietaryNotes: string;
  proposalNotes: string;
}
