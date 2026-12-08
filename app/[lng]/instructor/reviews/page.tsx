import React from 'react'
import Header from '../../../../components/shared/header'
import { Separator } from '@/components/ui/separator'
import InstructorReviewCard from '@/components/cards/instructor-review'
import { auth } from '@clerk/nextjs/server'
import { SearchParamsProps } from '@/app.types'
import { getReviews } from '@/actions/review.action'
import Pagination from '@/components/shared/pagination'
import { result } from 'lodash'

const Page = async ({ searchParams }: SearchParamsProps) => {
  const { userId } = await auth()
  const params = await searchParams
  const page = params.page ? +params.page : 1

  const { review, isNext } = await getReviews({
    clerkId: userId!,
    page,
    pageSize: 6,
  })
  return (
    <>
      <Header
        title='Reviews'
        description='Here you can see all the reviews of your courses'
      />

      <div className='mt-4 rounded-md bg-background p-4'>
        <h3 className='font-spaceGrotesk text-lg font-medium'> All Reviews</h3>
        <Separator className='my-3' />

        <div className='flex flex-col space-y-3'>
          {review.map(review => (
            <InstructorReviewCard
              key={review._id}
              review={JSON.parse(JSON.stringify(review))}
            />
          ))}
        </div>
        <div className=' mt-6'>
          <Pagination isNext={isNext} pageNumber={page} />
        </div>
      </div>
    </>
  )
}

export default Page
