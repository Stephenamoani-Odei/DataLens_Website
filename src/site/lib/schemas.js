import { z } from 'zod';
export const enquirySchema = z.object({
  name: z.string().trim().min(1, 'Please enter your name.').max(100, 'Name is too long.'),
  email: z.string().trim().min(1, 'Please enter your email address.').email('Please enter a valid email address.'),
  company: z.string().trim().max(100, 'Company name is too long.').optional(),
  interest: z.string().optional(),
  message: z.string().trim().min(10, 'Please describe your project (at least 10 characters).').max(2000, 'Please keep it under 2000 characters.'),
  website: z.string().max(0).optional(), // honeypot: must stay empty
});
