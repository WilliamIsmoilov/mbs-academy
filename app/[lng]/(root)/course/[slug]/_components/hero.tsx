'use client'

import useTranslate from '@/hooks/use-transalte'
import { Clock3 } from 'lucide-react'
import Image from 'next/image'
import { PiStudentBold } from 'react-icons/pi'
import dynamic from 'next/dynamic'
import { ICourse } from '@/app.types'
import { format } from 'date-fns'
const ReactStars = dynamic(() => import('react-stars'), { ssr: false })

const Hero = (course: ICourse) => {
  const t = useTranslate()
  return (
    <>
      <h1 className='font-spaceGrotesk text-4xl font-bold'>{course.title}</h1>

      <p className='mt-4 text-muted-foreground'>{course.description}</p>

      <div className='mt-4 flex flex-wrap items-center gap-6'>
        <div className='flex items-center gap-2'>
          <Image
            width={50}
            height={50}
            alt='author'
            src={course.instructor.picture}
            className='rounded-full'
          />
          <p className='font-spaceGrotesk font-bold'>
            {course.instructor.fullName}
          </p>
        </div>

        <div className='flex items-center gap-2 font-spaceGrotesk'>
          <p className=' font-bold text-[#E59819]'>{course.rating}</p>
          <ReactStars count={5} value={course.rating} />
          <p className='font-bold'>{course.reviewCount}</p>
        </div>

        <div className='flex items-center gap-2'>
          <PiStudentBold className='size-6' />
          <p className='font-spaceGrotesk font-bold'>
            {course.purchasedStudents} {t('students')}
          </p>
        </div>

        <div className='flex items-center gap-2'>
          <Clock3 className='size-6' />
          <p className='font-spaceGrotesk font-bold'>
            {t('lastUpdated')} {format(new Date(course.updatedAt), 'MM/yyyy')}
          </p>
        </div>
      </div>

      <Image
        src={course.previewImage}
        alt='courses'
        width={1920}
        height={1080}
        className='mt-4 rounded-md object-cover'
      />
    </>
  )
}

export default Hero
