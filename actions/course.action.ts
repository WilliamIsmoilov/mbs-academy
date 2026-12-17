'use server'

import Course from '@/database/course.model'
import { connectToDatabase } from '@/lib/mongoose'
import {
  GetAllCoursesParams,
  GetCourseParams,
  GetPaginationParams,
  ICreateCourse,
} from './types'
import { ICourse, ILesson } from '@/app.types'
import { revalidatePath } from 'next/cache'
import User from '@/database/user.model'
import { cache } from 'react'
import Section from '@/database/section.modal'
import Lesson from '@/database/lesson.model'
import { calculateTotalDuration } from '@/lib/utils'
import { QueryFilter, Types } from 'mongoose'
import Purchase from '@/database/purchase.model'
import UserProgress from '@/database/user-progress.model'
import Review from '@/database/review.model'
import Instructor from '@/app/[lng]/(root)/(home)/_components/instructor'

export const createCourse = async (course: ICreateCourse, clerkId: string) => {
  try {
    await connectToDatabase()
    const user = await User.findOne({ clerkId })
    await Course.create({ ...course, instructor: user._id })
    return true
  } catch (error) {
    throw new Error('Something went wrong createCourse:', error as Error)
  }
}

export const getCourses = async (params: GetCourseParams) => {
  try {
    await connectToDatabase()
    const { clerkId, page = 1, pageSize = 6 } = params
    const skipAmount = (page - 1) * pageSize
    const user = await User.findOne({ clerkId })
    const { _id } = user

    const courses = await Course.find({ instructor: user._id })
      .skip(skipAmount)
      .limit(pageSize)
      .populate({
        path: 'instructor',
        model: User,
        select: 'fullName picture clerkId',
      })

    const totalCourses = await Course.find({
      instructor: user._id,
    }).countDocuments()

    const isNext = totalCourses > skipAmount + courses.length

    const allCourses = await Course.find({ instructor: _id })
      .select('purchases currentPrice')
      .populate({
        path: 'purchases',
        model: Purchase,
        select: 'course',
        populate: {
          path: 'course',
          model: Course,
          select: 'currentPrice',
        },
      })

    const totalEarnings = allCourses
      .map(p => p.purchases)
      .flat()
      .map(p => p.course.currentPrice)
      .reduce((a, b) => a + b, 0)

    const totalStudents = allCourses
      .map(c => c.purchases.length)
      .reduce((a, b) => a + b, 0)

    return { courses, isNext, totalCourses, totalEarnings, totalStudents }
  } catch (error) {
    throw new Error('Something went wrong getCourse:', error as Error)
  }
}

export const getCourseById = async (id: string) => {
  try {
    await connectToDatabase()
    const course = await Course.findById(id)
    return course as ICourse
  } catch (err) {
    throw new Error('Something went wrong getCourseById:', err as Error)
  }
}

export const updateCourse = async (
  id: string,
  updateData: Partial<ICourse>,
  path: string,
) => {
  try {
    await connectToDatabase()
    const updatedCourse = await Course.findByIdAndUpdate(id, updateData)
    revalidatePath(path)
  } catch (err) {
    throw new Error('Something went wrong updateStatusCourse:', err as Error)
  }
}

export const deleteCourseById = async (id: string, path: string) => {
  try {
    await connectToDatabase()
    await Course.findByIdAndDelete(id)
    revalidatePath(path)
  } catch (err) {
    throw new Error('Something went wrong deleteCourseById:', err as Error)
  }
}

export const getFeaturedCourses = cache(async () => {
  try {
    await connectToDatabase()
    const course = await Course.find({ published: true })
      .limit(6)
      .sort({ createdAt: -1 })
      .select('previewImage title slug  oldPrice currentPrice instructor')
      .populate({
        path: 'instructor',
        select: 'fullName picture clerkId',
        model: 'User',
      })

    return course
  } catch (error) {
    throw new Error('something went wrong in getFeaturedCourses')
  }
})

export const getDetailedCourse = cache(async (id: string) => {
  try {
    await connectToDatabase()
    const course = await Course.findById(id)
      .select(
        'title description instructor previewImage oldPrice currentPrice learning requirements tags updatedAt level category language',
      )
      .populate({
        path: 'instructor',
        select: 'fullName picture clerkId',
        model: 'User',
      })

    const sections = await Section.find({ course: id }).populate({
      path: 'lessons',
      model: Lesson,
    })

    const totalLessons: ILesson[] = sections
      .map(section => section.lessons)
      .flat()

    const reviews = await Review.find({ course: id, isFlag: false }).select(
      'rating',
    )

    const rating = reviews.reduce((total, review) => total + review.rating, 0)

    const purchasedStudents = await Purchase.find({
      course: id,
    }).countDocuments()

    const calsRating = (rating / reviews.length).toFixed(1)
    const data = {
      ...course._doc,
      totalLessons: totalLessons.length,
      totalSections: sections.length,
      totalDuration: calculateTotalDuration(totalLessons),
      rating: calsRating === 'NaN' ? 0 : calsRating,
      reviewCount: reviews.length,
      purchasedStudents,
    }
    return data
  } catch (error) {
    throw new Error(
      'something went wrong in getdetailedCourses:',
      error as Error,
    )
  }
})

export const getAllCourses = async (params: GetAllCoursesParams) => {
  try {
    await connectToDatabase()
    const { page = 1, pageSize = 6, searchQuery, filter } = params
    const skipAmount = (page - 1) * pageSize

    const query: QueryFilter<typeof Course> = {}

    if (searchQuery) {
      query.$or = [{ title: { $regex: new RegExp(searchQuery, 'i') } }]
    }

    let sortOptions = {}

    switch (filter) {
      case 'newest':
        sortOptions = { createdAt: -1 }
        break
      case 'popular':
        sortOptions = { students: -1 }
        break
      case 'lowest-price':
        sortOptions = { currentPrice: 1 }
        break
      case 'highest-price':
        sortOptions = { currentPrice: -1 }
        break
      case 'english':
        query.language = 'english'
        break
      case 'uzbek':
        query.language = 'uzbek'
        break
      case 'russian':
        query.language = 'russian'
        break
      case 'turkish':
        query.language = 'turkish'
        break
      case 'korean':
        query.language = 'korean'
        break
      case 'beginner':
        query.level = 'beginner'
        break
      case 'intermediate':
        query.level = 'intermediate'
        break
      case 'advanced':
        query.level = 'advanced'
        break
      default:
        break
    }

    const courses = await Course.find(query)
      .select('previewImage title slug _id  oldPrice currentPrice instructor')
      .populate({
        path: 'instructor',
        select: 'fullName picture clerkId',
        model: 'User',
      })
      .skip(skipAmount)
      .limit(pageSize)
      .sort(sortOptions)

    const totalCourses = await Course.countDocuments(query)
    const isNext = totalCourses > skipAmount + courses.length

    return { courses, totalCourses, isNext }
  } catch (error) {
    throw new Error('Something went wrong getAllCourses:', error as Error)
  }
}

export const purchaseCourse = async (course: string, clerkId: string) => {
  try {
    await connectToDatabase()
    const user = await User.findOne({ clerkId })
    const checkCourse = await Course.findById(course)
      .select('purchases')
      .populate({
        path: 'purchases',
        model: Purchase,
        match: { user: user._id },
      })

    if (checkCourse.purchases.length > 0)
      return JSON.parse(JSON.stringify({ status: 200 }))

    const purchase = await Purchase.create({ user: user._id, course })

    await Course.findByIdAndUpdate(course, {
      $push: { purchases: purchase._id },
    })
    return JSON.parse(JSON.stringify({ status: 200 }))
  } catch (err) {
    console.log('purchaseCourse ERROR:', err)
    throw new Error('Something went wrong while purchasing course!')
  }
}

export const getDashboardCourse = async (clerkId: string, courseId: string) => {
  try {
    await connectToDatabase()
    const course = await Course.findById(courseId).select('title')
    const sections = await Section.find({ course: courseId })
      .select('title')
      .sort({ position: 1 })
      .populate({
        path: 'lessons',
        model: Lesson,
        select: 'title userProgress',
        options: { sort: { position: 1 } },
        populate: {
          path: 'userProgress',
          match: { userId: clerkId },
          model: UserProgress,
          select: 'lessonId',
        },
      })

    const lessons = sections.map(section => section.lessons).flat()
    const lessonIds = lessons.map(lesson => lesson._id)

    const validCompletedLessons = await UserProgress.find({
      userId: clerkId,
      lessonId: { $in: lessonIds },
      isCompleted: true,
    })

    const progressPercentage =
      (validCompletedLessons.length / lessons.length) * 100
    return { course, sections, progressPercentage }
  } catch (err) {
    throw new Error('something went wrong while getting dashboard course!')
  }
}

export const completeLesson = async (
  lessonId: string,
  userId: string,
  path: string,
) => {
  try {
    await connectToDatabase()
    const userProgress = await UserProgress.findOne({ userId, lessonId })
    if (userProgress) {
      userProgress.isCompleted = true
      await userProgress.save()
    } else {
      const newUserProgress = new UserProgress({
        userId,
        lessonId,
        isCompleted: true,
      })

      const lesson = await Lesson.findById(lessonId)
      lesson.userProgress.push(newUserProgress._id)
      await lesson.save()
      await newUserProgress.save()
    }
    revalidatePath(path)
  } catch (err) {
    throw new Error('Something wenty wrong', err as Error)
  }
}

export const unCompleteLesson = async (lessonId: string, path: string) => {
  try {
    await connectToDatabase()
    await UserProgress.findOneAndDelete({ lessonId })
    revalidatePath(path)
  } catch (err) {
    throw new Error('Something wnet wrong', err as Error)
  }
}

export const addFavouriteCourse = async (courseId: string, clerkId: string) => {
  try {
    await connectToDatabase()
    const isFavourite = await User.findOne({
      clerkId,
      favouriteCourses: courseId,
    })

    if (isFavourite) {
      throw new Error('Course is already added to facourite')
    }

    const user = await User.findOne({ clerkId })

    await User.findByIdAndUpdate(user._id, {
      $push: { favouriteCourses: courseId },
    })
  } catch (err) {
    throw new Error('Something wnet wrong favourite add ')
  }
}

export const addArchiveCourse = async (courseId: string, clerkId: string) => {
  try {
    await connectToDatabase()
    const isArchive = await User.findOne({
      clerkId,
      archiveCourses: courseId,
    })

    if (isArchive) {
      throw new Error('Course is already added to archive')
    }

    const user = await User.findOne({ clerkId })

    await User.findByIdAndUpdate(user._id, {
      $push: { archiveCourses: courseId },
    })
  } catch (err) {
    throw new Error('Something wnet wrong archive add ')
  }
}

export const addWishListCourse = async (courseId: string, clerkId: string) => {
  try {
    await connectToDatabase()
    const isWishlist = await User.findOne({
      clerkId,
      wishListCourses: courseId,
    })

    if (isWishlist) {
      throw new Error('Course is already added to wish list')
    }

    const user = await User.findOne({ clerkId })

    await User.findByIdAndUpdate(user._id, {
      $push: { wishListCourses: courseId },
    })
  } catch (err) {
    throw new Error('Failure on add wish list course')
  }
}

export const unFavouriteCourse = async (courseId: string, clerkId: string) => {
  try {
    await connectToDatabase()

    const user = await User.findOne({ clerkId })
    await User.findByIdAndUpdate(user._id, {
      $pull: { favouriteCourses: courseId },
    })
  } catch (error) {
    throw new Error('UnFavourite course something went wrong')
  }
}

export const unArchiveCourse = async (courseId: string, clerkId: string) => {
  try {
    await connectToDatabase()

    const user = await User.findOne({ clerkId })
    await User.findByIdAndUpdate(user._id, {
      $pull: { archiveCourses: courseId },
    })
  } catch (error) {
    throw new Error('unArchiveCourse course something went wrong')
  }
}

export const getUserCourseState = async (courseId: string, clerkId: string) => {
  await connectToDatabase()
  const user = await User.findOne({ clerkId }).lean()

  return {
    isFavourite: !!user?.favouriteCourses?.some(
      (id: Types.ObjectId) => id.toString() === courseId,
    ),
    isArchive: !!user?.archiveCourses?.some(
      (id: Types.ObjectId) => id.toString() === courseId,
    ),
  }
}

export const getIsPurchased = async (clerkId: string, courseId: string) => {
  try {
    await connectToDatabase()
    const user = await User.findOne({ clerkId })
    const isPurchased = await Purchase.findOne({
      user: user._id,
      course: courseId,
    })

    return !!isPurchased
  } catch (err) {
    throw new Error('Failure get purchased course')
  }
}

export const getProgressCourse = async (clerkId: string, courseId: string) => {
  try {
    await connectToDatabase()

    const sections = await Section.find({ course: courseId }).populate({
      path: 'lessons',
      model: Lesson,
      options: { sort: { order: 1 } },
    })

    const lessons = sections.map(section => section.lessons).flat()
    const lessonIds = lessons.map(lesson => lesson._id)

    const validCompletedLessons = await UserProgress.find({
      userId: clerkId,
      lessonId: { $in: lessonIds },
      isCompleted: true,
    })

    const progressPercentage =
      (validCompletedLessons.length / lessons.length) * 100

    return progressPercentage
  } catch (err) {}
}

export const getStudentCourse = async (clerkId: string) => {
  try {
    await connectToDatabase()
    const user = await User.findOne({ clerkId }).select('_id')

    const purchasedCourses = await Purchase.find({ user: user._id }).populate({
      path: 'course',
      model: Course,
      select: 'title price _id previewImage slug category currentPrice',
    })

    const courses = purchasedCourses.filter(el => el.course !== null)

    const allCourses = []

    for (const item of courses) {
      const progress = await getProgressCourse(clerkId, item.course._id)
      allCourses.push({ ...item._doc, progress })
    }

    const expences = allCourses
      .map(c => c.course.currentPrice)
      .reduce((a, b) => a + b, 0)

    return { allCourses, expences }
  } catch (err) {
    throw new Error('Failure on getting students course')
  }
}

export const getWishList = async (clerkId: string) => {
  try {
    await connectToDatabase()

    const user = await User.findOne({ clerkId }).select('wishListCourses')

    const wishList = await Course.find({ _id: { $in: user.wishListCourses } })
      .select('previewImage title slug oldPrice currentPrice instructor')
      .populate({
        path: 'instructor',
        select: 'fullName picture clerkId',
        model: User,
      })

    return wishList
  } catch (error) {
    throw new Error('Failure on getting wish list')
  }
}

export const getAdminCourses = async (params: GetPaginationParams) => {
  try {
    await connectToDatabase()
    const { page = 1, pageSize = 3 } = params
    const skipAmount = (page - 1) * pageSize

    const courses = await Course.find()
      .skip(skipAmount)
      .limit(pageSize)
      .sort({ createdAt: -1 })
      .populate({
        path: 'instructor',
        select: 'fullName picture clerkId',
        model: User,
      })
    const totalCourses = await Course.countDocuments()
    const isNext = totalCourses > skipAmount + courses.length
    return { courses, totalCourses, isNext }
  } catch (err) {
    const result = err as Error
    throw new Error(result.message)
  }
}
