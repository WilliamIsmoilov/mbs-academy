'use server'

import Notification from '@/database/notification'
import { connectToDatabase } from '@/lib/mongoose'
import { revalidatePath } from 'next/cache'

export const sendNotification = async (clerkId: string, message: string) => {
  try {
    await connectToDatabase()
    await Notification.create({ user: clerkId, message })
  } catch (err) {
    const result = err as Error
    throw new Error(result.message)
  }
}

export const getCount = async (clerkId: string) => {
  try {
    await connectToDatabase()
    return await Notification.countDocuments({ user: clerkId, isRead: false })
  } catch (err) {
    const result = err as Error
    throw new Error(result.message)
  }
}

export const getNotifications = async (clerkId: string) => {
  try {
    await connectToDatabase()
    const notification = await Notification.find({ user: clerkId }).sort({
      createdAt: -1,
    })

    notification.forEach(async n => {
      n.isRead = true
      await n.save()
    })
    return notification
  } catch (err) {
    const result = err as Error
    throw new Error(result.message)
  }
}

export const clearNotifications = async (clerkId: string, path: string) => {
  try {
    await connectToDatabase()
    await Notification.deleteMany({ user: clerkId })
    revalidatePath(path)
  } catch (err) {
    const result = err as Error
    throw new Error(result.message)
  }
}

export const deleteNotifcation = async (id: string, path: string) => {
  try {
    await connectToDatabase()
    await Notification.findByIdAndDelete(id)
    revalidatePath(path)
  } catch (err) {
    const result = err as Error
    throw new Error(result.message)
  }
}
