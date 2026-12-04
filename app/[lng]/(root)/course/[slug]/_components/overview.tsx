'use client'

import { getCourseSections } from '@/actions/section.action'
import { ICourse, IReview, ISection } from '@/app.types'
import ReviewCard from '@/components/cards/review.card'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import useTranslate from '@/hooks/use-transalte'
import {
  BadgeCheck,
  CalendarRange,
  Dot,
  ListOrdered,
  MonitorPlay,
  Star,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import SectionList from './section-list'
import SectionLoading from '@/components/shared/section-loading'
import { getCourseReviews } from '@/actions/review.action'
import AllReviws from './all-reviews'
import NoResult from '@/components/shared/no-result'
import ReviewLoading from '@/components/shared/review-laoding'

const Overview = (course: ICourse) => {
  const t = useTranslate()

  const [isLoading, setIsLoading] = useState(true)
  const [sections, setSections] = useState<ISection[]>([])
  const [reviews, setReviews] = useState<IReview[]>([])

  useEffect(() => {
    const getData = async () => {
      try {
        const [sections, reviews] = await Promise.all([
          getCourseSections(course._id),
          getCourseReviews(course._id, 6),
        ])

        setSections(sections)
        setReviews(reviews)
        setIsLoading(false)
      } catch (error) {
        setIsLoading(false)
      }
    }
    getData()
  }, [])

  return (
    <>
      <div className='mt-6 rounded-md bg-gradient-to-t from-background to-secondary p-4 lg:p-6'>
        <h2 className='font-spaceGrotesk text-3xl font-bold'>
          {t('whatYouWillLearn')}
        </h2>

        <div className='mt-5 grid grid-cols-1 gap-4 md:grid-cols-2'>
          {course.learning.split(', ').map(item => (
            <div className='flex gap-2' key={item}>
              <BadgeCheck className='size-5 text-blue-500' />
              <p className='flex-1'>{item}</p>
            </div>
          ))}
        </div>
      </div>

      <div className='mt-8 rounded-md bg-gradient-to-b from-background to-secondary p-4 lg:p-6'>
        <h2 className='font-spaceGrotesk text-3xl font-bold'>
          {t('courseContent')}
        </h2>

        <div className='mt-2 flex flex-row flex-wrap gap-8'>
          <div className='flex flex-col'>
            <ListOrdered className='size-10 ' />
            <p className='font-spaceGrotesk text-xl font-bold'>
              {t('numberOfModules')}
            </p>
            <div className='text-2xl font-medium'>{course.totalSections}</div>
          </div>

          <div className='flex flex-col'>
            <MonitorPlay className='size-10 ' />
            <p className='font-spaceGrotesk text-xl font-bold'>
              {t('numberOfLessons')}
            </p>
            <div className='text-2xl font-medium'>{course.totalLessons}</div>
          </div>

          <div className='flex flex-col '>
            <CalendarRange className='size-10 ' />
            <p className='font-spaceGrotesk text-xl font-bold'>
              {t('courseDuration')}
            </p>
            <div className='text-2xl font-medium'>
              {course.totalDuration.split('.')[0]}
              {course.totalDuration.split('.')[1]} {t('minutes')}
            </div>
          </div>
        </div>

        <Separator className='my-3' />

        {isLoading ? (
          <div className='mt-4 flex flex-col  gap-1'>
            {Array.from({ length: course.totalSections }).map((_, i) => (
              <SectionLoading key={i} />
            ))}
          </div>
        ) : (
          <Accordion type='single' collapsible defaultValue='item-1'>
            {sections.map(section => (
              <SectionList key={section._id} {...section} />
            ))}
          </Accordion>
        )}
      </div>

      <div className='mt-8 rounded-md bg-secondary p-4 lg:p-6'>
        <h2 className='font-spaceGrotesk text-3xl font-bold'>
          {t('requirements')}
        </h2>

        <div className='mt-2'>
          {course.requirements.split(', ').map(i => (
            <div className='mt-1 flex items-center' key={i}>
              <Dot />
              <p className='flex-1 text-slate-400'>{i}</p>
            </div>
          ))}
        </div>
      </div>

      {isLoading ? (
        <ReviewLoading />
      ) : !isLoading && reviews.length ? (
        <div className='mt-8 flex flex-col pb-20'>
          <div className='mt-6 flex items-center gap-1 font-spaceGrotesk text-xl'>
            <Star className='fill-[#DD6B20] text-[#DD6B20]' />
            <div className='font-medium'>
              {t('reviewCourse')}:{' '}
              <span className='font-bold'>{course.rating}</span>
            </div>
            <Dot />
            <div className='font-medium'>
              <span className='font-bold'>{course.reviewCount} </span>
              {t('review')}
            </div>
          </div>

          <div className='mt-5 grid grid-cols-1 gap-2 lg:grid-cols-2'>
            {reviews.map(review => (
              <ReviewCard review={review} key={review._id} />
            ))}
          </div>

          {course.reviewCount > 6 && <AllReviws {...course} />}
        </div>
      ) : (
        <NoResult title={t('noReviews')} desc={t('noReviewsDescription')} />
      )}
    </>
  )
}

export default Overview
