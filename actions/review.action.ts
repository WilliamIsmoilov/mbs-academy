'use server'

import { IReview } from '@/app.types'
import Review from '@/database/review.model'
import User from '@/database/user.model'
import { connectToDatabase } from '@/lib/mongoose'

export const createReview = async (
  data: Partial<IReview>,
  clerkId: string,
  course: string,
) => {
  try {
    await connectToDatabase()
    const user = await User.findOne({ clerkId })
    await Review.create({ user: user._id, course, ...data })
  } catch (error) {
    throw new Error('Something went wrong', error as Error)
  }
}

export const getReview = async (course: string, clerkId: string) => {
  try {
    await connectToDatabase()
    const user = await User.findOne({ clerkId })

    const review = await Review.findOne({ user: user._id, course })
    return JSON.parse(JSON.stringify(review))
  } catch (err) {
    throw new Error('Something went wrong', { cause: err })
  }
}

export const updateReview = async (data: Partial<IReview>) => {
  try {
    await connectToDatabase()
    await Review.findByIdAndUpdate(data._id, data)
  } catch (error) {
    throw new Error('Something went wrong update review', error as Error)
  }
}
