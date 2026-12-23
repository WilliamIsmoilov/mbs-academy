'use server'

import { connectToDatabase } from '@/lib/mongoose'
import { GetPaginationParams, ICreatedUser, IUpdateUser } from './types'
import User from '@/database/user.model'
import { revalidatePath } from 'next/cache'
import Review from '@/database/review.model'
import Course from '@/database/course.model'
import { cache } from 'react'

export const createUser = async (data: ICreatedUser) => {
  try {
    await connectToDatabase()
    console.log('connected to db')

    const { clerkId, email, fullName, picture } = data
    const isExist = await User.findOne({ clerkId })

    if (isExist) {
      const updatedUser = await User.findOneAndUpdate(
        { email },
        { fullName, picture, clerkId },
        { new: true },
      )
      return updatedUser
    }

    const newUser = User.create(data)

    return newUser
  } catch (error) {
    throw new Error('Error creating user. Please try again.')
  }
}

export const updateUser = async (data: IUpdateUser) => {
  try {
    await connectToDatabase()

    console.log('connected to db')
    const { clerkId, updatedUser, path } = data
    const updateduser = await User.findOneAndUpdate({ clerkId }, updatedUser)
    if (path) {
      return revalidatePath(path)
    }
    return JSON.parse(JSON.stringify(updateduser))
  } catch (error) {
    throw new Error('Error updating user. Please try again.')
  }
}

export const getUserById = cache(async (clerkId: string) => {
  try {
    await connectToDatabase()
    return await User.findOne({ clerkId })
  } catch (error) {
    throw new Error('Error getting user. Please try again.')
  }
})

export const getUser = async (clerkId: string) => {
  try {
    await connectToDatabase()
    const data = await User.findOne({ clerkId }).select(
      'isAdmin fullName picture clerkId email role ',
    )
    if (!data) return 'notFound'

    return JSON.parse(JSON.stringify(data))
  } catch (err) {
    throw new Error('Error getting user. Please try again.')
  }
}

export const getUserReviews = async (clerkId: string) => {
  try {
    await connectToDatabase()

    const user = await User.findOne({ clerkId }).select('_id')

    const reviews = await Review.find({ user: user._id })
      .sort({ createdAt: -1 })
      .populate({
        path: 'user',
        model: User,
        select: 'fullName picture clerkId',
      })
      .populate({ path: 'course', model: Course, select: 'title' })

    return reviews
  } catch (err) {
    throw new Error('Failure on getting user reviews')
  }
}

export const getAdminInstructors = async (params: GetPaginationParams) => {
  try {
    await connectToDatabase()
    const { page = 1, pageSize = 3 } = params
    const skipAmount = (page - 1) * pageSize

    const instructors = await User.find({ role: 'instructor' })
      .skip(skipAmount)
      .limit(pageSize)
      .sort({ createdAt: -1 })
      .select('picture fullName job _id')

    const totalInstructor = await User.countDocuments({ role: 'instructor' })
    const isNext = totalInstructor > skipAmount + instructors.length

    return { instructors, totalInstructor, isNext }
  } catch (err) {
    const result = err as Error
    throw new Error(result.message)
  }
}

export const getInstructorsByAdmin = async () => {
  try {
    await connectToDatabase()
    return await User.find({ approvedInstructor: true }).select(
      'role email github   isAdmin youtube job website clerkId',
    )
  } catch (err) {
    const result = err as Error
    throw new Error(result.message)
  }
}

export const getRole = async (clerkId: string) => {
  try {
    await connectToDatabase()
    const user = await User.findOne({ clerkId }).select('role isAdmin')
    return user
  } catch (err) {
    const result = err as Error
    throw new Error(result.message)
  }
}
