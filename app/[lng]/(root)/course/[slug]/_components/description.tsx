'use client'

import { ICourse } from '@/app.types'
import { Button } from '@/components/ui/button'
import useTranslate from '@/hooks/use-transalte'
import {
  BarChart2,
  Clock,
  Languages,
  MonitorPlay,
  Infinity,
} from 'lucide-react'
import { GrCertificate } from 'react-icons/gr'
import { BiCategory } from 'react-icons/bi'
import { useState } from 'react'
import { useAuth } from '@clerk/nextjs'

import { useRouter } from 'next/navigation'

import { useCart } from '@/hooks/use-carts'
import Link from 'next/link'
import { toast } from 'sonner'
import { addWishListCourse } from '@/actions/course.action'

interface Props {
  course: ICourse
  isPurchased: boolean
}

const Description = ({ course, isPurchased }: Props) => {
  const t = useTranslate()
  const { userId } = useAuth()
  const router = useRouter()

  const [IsLoading, setIsLoading] = useState(false)
  const { addToCart } = useCart()

  const onCart = () => {
    setIsLoading(true)
    addToCart(course)
    router.push('/shopping/cart')
  }

  const onAdd = () => {
    if (!userId) return toast.error('Please Sign up first!')
    setIsLoading(true)
    const promise = addWishListCourse(course._id, userId!).finally(() =>
      setIsLoading(false),
    )

    toast.promise(promise, {
      loading: t('loading'),
      success: t('successfully'),
      error: `${t('alreadyAdded')} WishList!`,
    })
  }

  return (
    <div className='rounded-md border bg-secondary/50 p-4 shadow-lg dark:shadow-white/20 lg:sticky lg:top-24 lg:p-6'>
      <div className='flex items-center justify-between font-spaceGrotesk'>
        <div className='text-2xl font-bold'>
          ${' '}
          {course.currentPrice.toLocaleString('en-US', {
            style: 'currency',
            currency: 'USD',
          })}
        </div>
        <div className='font-bold line-through'>
          ${' '}
          {course.oldPrice.toLocaleString('en-US', {
            style: 'currency',
            currency: 'USD',
          })}
        </div>
      </div>

      {isPurchased ? (
        <Button size={'lg'} className='mt-2 w-full font-bold relative' asChild>
          <Link href={`/dashboard/${course._id}`}>{t('toLesson')}</Link>
        </Button>
      ) : (
        <Button
          size={'lg'}
          className='mt-2 w-full font-bold relative'
          onClick={onCart}
          disabled={IsLoading}
        >
          {t('buyNow')}
        </Button>
      )}

      <Button
        size={'lg'}
        className='mt-2 w-full font-bold relative'
        variant={'outline'}
        disabled={IsLoading}
        onClick={onAdd}
      >
        {t('addWishlist')}
      </Button>

      <p className='my-3 text-center text-sm text-muted-foreground'>
        {t('guarantee')}
      </p>

      <div className='mt-4 flex items-center justify-between border-b pb-2'>
        <div className='flex items-center gap-2 font-spaceGrotesk'>
          <MonitorPlay className='size-5' />
          <span className='font-bold'>{t('lessons')}</span>
        </div>
        <p className='text-muted-foreground'>{course.totalLessons}</p>
      </div>

      <div className='mt-2 flex items-center justify-between border-b pb-2'>
        <div className='flex items-center gap-2 font-spaceGrotesk'>
          <Clock className='size-5' />
          <span className='font-bold'>{t('durations')}</span>
        </div>
        <p className='text-muted-foreground'>
          {course.totalDuration} {t('minutes')}
        </p>
      </div>

      <div className='mt-2 flex items-center justify-between border-b pb-2'>
        <div className='flex items-center gap-2 font-spaceGrotesk'>
          <BarChart2 className='size-5' />
          <span className='font-bold'>{t('skillLevel')}</span>
        </div>
        <p className='text-muted-foreground capitalize'>{course.level}</p>
      </div>

      <div className='mt-2 flex items-center justify-between border-b pb-2'>
        <div className='flex items-center gap-2 font-spaceGrotesk'>
          <Languages className='size-5' />
          <span className='font-bold'>{t('language')}</span>
        </div>
        <p className='text-muted-foreground capitalize'>{course.language}</p>
      </div>

      <div className='mt-2 flex items-center justify-between border-b pb-2'>
        <div className='flex items-center gap-2 font-spaceGrotesk'>
          <BiCategory className='size-5' />
          <span className='font-bold'>{t('category')}</span>
        </div>
        <p className='text-muted-foreground capitalize'>{course.category}</p>
      </div>

      <div className='mt-2 flex items-center justify-between border-b pb-2'>
        <div className='flex items-center gap-2 font-spaceGrotesk'>
          <GrCertificate className='size-5' />
          <span className='font-bold'>{t('certificate')}</span>
        </div>
        <p className='text-muted-foreground'>{t('yes')}</p>
      </div>

      <div className='mt-2 flex items-center justify-between border-b pb-2'>
        <div className='flex items-center gap-2 font-spaceGrotesk'>
          <Infinity className='size-5' />
          <span className='font-bold'>{t('fullLifetime')}</span>
        </div>
        <p className='text-muted-foreground'>{t('yes')}</p>
      </div>
    </div>
  )
}

export default Description
