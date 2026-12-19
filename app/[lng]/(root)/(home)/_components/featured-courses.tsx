'use client'

import { ICourse } from '@/app.types'
import CourseCard from '@/components/cards/course.card'
import { Button } from '@/components/ui/button'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { filterCourses } from '@/constants'
import useTranslate from '@/hooks/use-transalte'
import { cn, formQueryUrl } from '@/lib/utils'
import { useRouter, useSearchParams } from 'next/navigation'
import React, { useState } from 'react'

interface Props {
  courses: ICourse[]
}

const FeaturedCourses = ({ courses }: Props) => {
  const t = useTranslate()

  const searchParams = useSearchParams()
  const page = searchParams.get('page')

  const router = useRouter()

  const onUpdateParams = (value: string) => {
    const newUrl = formQueryUrl({
      value,
      key: 'filter',
      params: searchParams.toString(),
      toCourse: true,
    })

    router.push(newUrl)
  }

  return (
    <div className='container mx-auto max-w-6xl py-12 max-md:px-4'>
      <div className='flex items-center justify-between max-md:flex-col max-md:items-center'>
        <div className='flex flex-col space-y-1'>
          <h1 className='font-spaceGrotesk text-3xl font-bold'>
            {t('exploreCourses')}
          </h1>
          <p className='text-sm text-muted-foreground'>
            {t('exploreCoursesDescription')}
          </p>
        </div>

        <div className='flex items-center justify-center gap-1 self-end max-md:mt-4 max-md:w-full max-md:justify-start max-md:overflow-x-auto max-md:rounded-full max-md:bg-primary max-md:p-2 max-md:[scrollbar-width:none] max-md:[&::-webkit-scrollbar]:hidden'>
          {filterCourses.map(item => (
            <Button
              key={item.name}
              rounded={'full'}
              variant={item.name === 'all' ? 'secondary' : 'ghost'}
              className={cn(
                'font-medium max-md:bg-secondary px-4 py-5 w-1/4 max-md:h-auto max-md:w-auto max-md:min-w-0 max-md:flex-1 max-md:whitespace-normal max-md:px-1 max-md:py-2 max-md:text-center max-md:text-xs max-md:leading-tight',
                item.name === 'all' && 'text-primary',
              )}
              onClick={() => onUpdateParams(item.name)}
            >
              {t(item.label)}
            </Button>
          ))}
        </div>
      </div>
      <div className='mt-4 flex flex-col space-y-4 md:hidden'>
        {courses.map(course => (
          <CourseCard key={course.title} {...course} />
        ))}
      </div>
      <Carousel
        opts={{ align: 'start' }}
        className='mt-6 hidden w-full md:flex'
      >
        <CarouselContent className='w-full'>
          {courses.map(course => (
            <CarouselItem
              key={course.title}
              className='md:basis-1/2 lg:basis-1/3'
            >
              <CourseCard {...course} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  )
}

export default FeaturedCourses
