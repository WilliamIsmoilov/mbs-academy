import Header from '../../../../components/shared/header'
import StatisticCard from '@/components/cards/statistics.card'
import { MessagesSquare, MonitorPlay } from 'lucide-react'
import { GrMoney } from 'react-icons/gr'
import { PiStudent } from 'react-icons/pi'
import InstructorCourseCard from '@/components/cards/instructor-course'
import ReviewCard from '@/components/cards/review.card'

import { getCourses } from '@/actions/course.action'
import { auth } from '@clerk/nextjs/server'
import { formatAndDivideNumber } from '@/lib/utils'
import { getReviews } from '@/actions/review.action'
import { getRole } from '@/actions/user.action'
import { redirect } from 'next/navigation'

const Dashboard = async () => {
  const { userId } = await auth()
  const user = await getRole(userId!)
  if (user.role !== 'instructor') return redirect('/')
  const result = await getCourses({ clerkId: userId! })
  const { review, totalReview, isNext } = await getReviews({ clerkId: userId! })
  return (
    <>
      <Header title='Dashboard' description='Welcome to your dashboard' />

      <div className='grid grid-cols-4 gap-4 mt-4'>
        <StatisticCard
          label='Total courses'
          value={result.totalCourses.toString()}
          Icon={MonitorPlay}
        />
        <StatisticCard
          label='Total students'
          value={formatAndDivideNumber(result.totalStudents)}
          Icon={PiStudent}
        />
        <StatisticCard
          label='Total Sales'
          value={result.totalEarnings.toLocaleString('en-US', {
            style: 'currency',
            currency: 'USD',
          })}
          Icon={GrMoney}
        />

        <StatisticCard
          label='Total reviews'
          value={totalReview.toString()}
          Icon={MessagesSquare}
        />
      </div>

      <Header
        title='Latest courses'
        description='Here are your latest courses'
      />

      <div className='mt-4 grid grid-cols-3 gap-4'>
        {result.courses.map(course => (
          <InstructorCourseCard key={course.title} course={course} />
        ))}
      </div>

      <Header title='Reviews' description='Here are your latest reviews' />

      <div className='mt-4 grid grid-cols-3 gap-4'>
        {review.map(review => (
          <div className='rounded-md bg-background px-4 pb-4' key={review._id}>
            <ReviewCard review={JSON.parse(JSON.stringify(review))} />
          </div>
        ))}
      </div>
    </>
  )
}

export default Dashboard
