import { getUserReviews } from '@/actions/user.action'
import InstructorReviewCard from '@/components/cards/instructor-review'
import Header from '@/components/shared/header'
import NoResult from '@/components/shared/no-result'
import { translation } from '@/i18n/server'
import { LngParams } from '@/types/indeex'
import { auth } from '@clerk/nextjs/server'
import React from 'react'

const Page = async ({ params }: LngParams) => {
  const { lng } = await params
  const { t } = await translation(lng)
  const { userId } = await auth()
  const reviews = await getUserReviews(userId!)
  return (
    <>
      <Header title={t('review')} description={t('reviewDescription')} />

      {reviews.length === 0 && (
        <NoResult title={t('noReviews')} desc={t('noReviewDescription')} />
      )}

      <div className='mt-4 flex max-w-xl flex-col space-y-3'>
        {reviews.map(review => (
          <InstructorReviewCard
            key={review._id}
            review={JSON.parse(JSON.stringify(review))}
            isProfile
          />
        ))}
      </div>
    </>
  )
}

export default Page
