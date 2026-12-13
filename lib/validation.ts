import { title } from 'process'
import { z } from 'zod'
import { de } from 'zod/v4/locales'

export const contactSchema = z.object({
  message: z.string().min(10),
  email: z.string().email(),
  name: z.string().min(3),
})

export const courseSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(10),
  learning: z.string(),
  requirements: z.string(),
  level: z.string(),
  language: z.string(),
  category: z.string(),
  oldPrice: z.string().min(0),
  currentPrice: z.string().min(0),
})

export const courseFieldSchema = z.object({
  title: z.string().min(3),
  slug: z.string().min(3),
})

export const descriptionFieldSchema = z.object({
  description: z.string().min(10),
})

export const informationFieldSchema = z.object({
  learning: z.string(),
  requirements: z.string(),
  tags: z.string(),
})

export const selectFieldsSchema = z.object({
  level: z.string(),
  language: z.string(),
  category: z.string(),
})

export const priceFieldSchema = z.object({
  oldPrice: z.string(),
  currentPrice: z.string(),
})
export const sectionFieldSchema = z.object({
  title: z.string(),
})

export const lessonFieldSchema = z.object({
  title: z.string().min(3),
  content: z.string().optional(),
  videoUrl: z.url(),
  hours: z.string(),
  minutes: z.string(),
  seconds: z.string(),
  free: z.boolean().optional(),
})

export const profileSchema = z.object({
  bio: z.string().min(10).optional(),
  phone: z.string().optional(),
  job: z.string().min(3).optional(),
  website: z.url().optional(),
  linkedin: z.url().optional(),
  github: z.url().optional(),
  youtube: z.url().optional(),
})

export const reviewSchema = z.object({
  data: z.string(),
})

export const addressSchema = z.object({
  fullName: z.string(),
  address: z.string(),
  city: z.string(),
  zip: z.string(),
})

export const couponSchema = z.object({
  code: z.string().min(3),
})

export const basicInstructorSchema = z.object({
  name: z.string().min(3),
  email: z.email(),
  phone: z.string().min(7),
})

export const socialMediaSchema = z.object({
  youtube: z.url(),
  linkedIn: z.url(),
  github: z.url(),
  website: z.url(),
})

export const bioSchema = z.object({
  job: z.string().min(3),
  bio: z.string().min(10),
})
