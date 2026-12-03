import { z } from 'zod';

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter at least 2 characters for your name.')
    .max(100, 'Name must be 100 characters or fewer.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.')
    .max(160, 'Email must be 160 characters or fewer.'),
  message: z
    .string()
    .trim()
    .min(10, 'Please enter a message of at least 10 characters.')
    .max(2000, 'Message must be 2000 characters or fewer.'),
  // Honeypot field — must stay empty for real users
  website: z.string().max(0, 'Invalid submission.').optional().default(''),
  // Optional client render timestamp for basic bot timing check
  startedAt: z.number().optional(),
});

export type ContactPayload = z.input<typeof contactSchema>;
