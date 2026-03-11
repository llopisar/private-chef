import { z } from 'zod';
import { locales } from '@/lib/locales';

export const bookingRequestSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(180),
  phone: z.string().trim().min(6).max(40),
  preferredLanguage: z.enum(locales),
  dateFlexibility: z.string().trim().min(3).max(180),
  location: z.string().trim().min(3).max(180),
  guestCount: z.coerce.number().int().min(1).max(20),
  occasionType: z.string().trim().min(2).max(120),
  dietaryNotes: z.string().trim().max(500).default(''),
  proposalNotes: z.string().trim().max(700).default('')
});

export type BookingRequestInput = z.infer<typeof bookingRequestSchema>;
