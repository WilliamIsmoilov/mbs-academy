import { getAdminReviews } from '@/actions/review.action'
import { SearchParamsProps } from '@/app.types'
import InstructorReviewCard from '@/components/cards/instructor-review'
import Header from '@/components/shared/header'
import Pagination from '@/components/shared/pagination'
import React from 'react'

const Page = async ({ searchParams }: SearchParamsProps) => {
  const params = await searchParams
  const page = params.page ? +params.page : 1
  const reviewData = await getAdminReviews({ page, pageSize: 6 })
  return (
    <>
      <Header title='All Reviews' description='Here are your latest reviews' />

      <div className='mt-4 rounded-md bg-background p-4'>
        {reviewData.reviews.map(review => (
          <InstructorReviewCard
            key={review._id}
            review={JSON.parse(JSON.stringify(review))}
          />
        ))}
      </div>
      <div className='mt-6'>
        <Pagination pageNumber={page} isNext={reviewData.isNext} />
      </div>
    </>
  )
}

export default Page
