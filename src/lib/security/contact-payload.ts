import {z} from 'zod'
import {normalizeText} from '@/lib/contact-validation'

const plainText = (maxLength: number) => z.string().max(maxLength).transform((value) => normalizeText(value, maxLength))

export const contactPayloadSchema = z.object({
  fullName: plainText(80),
  email: plainText(120),
  phone: plainText(20),
  callTime: plainText(40),
  topic: plainText(100),
  message: plainText(1200).optional().default(''),
  privacyNoticeAcknowledged: z.literal(true),
  website: plainText(120).optional().default(''),
  turnstileToken: z.string().min(1).max(2048),
  submissionId: z.uuid(),
}).strict()

export type ContactPayload = z.infer<typeof contactPayloadSchema>
