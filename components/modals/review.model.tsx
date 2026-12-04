'use client'

import { useReview } from '@/hooks/use-review'
import React, { useEffect, useState } from 'react'
import { Dialog, DialogContent, DialogTitle } from '../ui/dialog'
import FillLoading from '../shared/fill-loading'
import ReactStars from 'react-stars'
import { Controller, useForm } from 'react-hook-form'
import { reviewSchema } from '@/lib/validation'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Field } from '../ui/field'
import { Textarea } from '../ui/textarea'
import { Button } from '../ui/button'
import { useAuth } from '@clerk/nextjs'
import { createReview, getReview, updateReview } from '@/actions/review.action'
import { useParams } from 'next/navigation'
import { toast } from 'sonner'
import { IReview } from '@/app.types'
import useTranslate from '@/hooks/use-transalte'

const ReviewModel = () => {
  const [rating, setRating] = useState(0)
  const [review, setReview] = useState<IReview | null>(null)
  const { isLoading, isOpen, onClose, startLoading, stopLoading } = useReview()
  const { userId } = useAuth()
  const { courseId } = useParams()
  const t = useTranslate()

  const form = useForm<z.infer<typeof reviewSchema>>({
    resolver: zodResolver(reviewSchema),
    defaultValues: { data: '' },
  })
  const onSubmit = async (values: z.infer<typeof reviewSchema>) => {
    startLoading()

    const data = { ...values, rating }
    let promise
    if (review) {
      promise = updateReview({ ...data, _id: review._id })
    } else {
      promise = createReview(data, userId!, `${courseId}`)
    }

    promise.then(() => onClose()).finally(() => stopLoading())

    toast.promise(promise, {
      loading: t('loading'),
      success: t('successfully'),
      error: t('error'),
    })
  }

  useEffect(() => {
    async function fetchReview() {
      startLoading()
      const res = await getReview(`${courseId}`, userId!)
      if (res) {
        setRating(res.rating)
        setReview(res)
        form.setValue('data', res.data)
      }
      stopLoading()
    }
    if (review && userId) {
      fetchReview()
    }
  }, [isOpen, userId])

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        {isLoading && <FillLoading />}
        <div className='flex flex-col items-center justify-center space-y-4'>
          <div className='mt-4 text-xl font-medium font-spaceGrotesk'>
            {review
              ? t('changeReview')
              : rating
                ? t('whyReview')
                : t('rateCourse')}
          </div>
          <ReactStars
            value={rating}
            size={30}
            onChange={val => setRating(val)}
            color2='#E59819'
          />

          {rating ? (
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className='flex w-full flex-col'
            >
              <Controller
                control={form.control}
                name='data'
                render={({ field }) => (
                  <Field className='flex w-full flex-col'>
                    <Textarea
                      className='h-36 resize-none bg-secondary font-medium'
                      placeholder={t('reviewPlaceholder')}
                      {...field}
                      disabled={isLoading}
                    />
                  </Field>
                )}
              />
              <div className='flex justify-end py-2'>
                <Button
                  type='submit'
                  disabled={isLoading}
                  className='font-spaceGrotesk font-bold'
                >
                  {review ? t('change') : t('submit')}
                </Button>
              </div>
            </form>
          ) : null}
        </div>
        <DialogTitle></DialogTitle>
      </DialogContent>
    </Dialog>
  )
}

export default ReviewModel
