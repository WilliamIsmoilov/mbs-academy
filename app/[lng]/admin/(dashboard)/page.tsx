import { getAdminCourses } from '@/actions/course.action'
import { getBalance } from '@/actions/payment.action'
import { getAdminReviews } from '@/actions/review.action'
import { getAdminInstructors, getRole } from '@/actions/user.action'
import AdminCourseCard from '@/components/cards/admin-course.card'
import InstructorReviewCard from '@/components/cards/instructor-review'
import InstructorCard from '@/components/cards/instructor.card'

import StatisticCard from '@/components/cards/statistics.card'
import Header from '@/components/shared/header'
import { auth } from '@clerk/nextjs/server'
import { MessagesSquare, MonitorPlay, User } from 'lucide-react'
import { redirect } from 'next/navigation'
import { GrMoney } from 'react-icons/gr'

const Page = async () => {
  const { userId } = await auth()
  const user = await getRole(userId!)
  if (!user.isAdmin) return redirect('/')
  const courseData = await getAdminCourses({})
  const reviewData = await getAdminReviews({})
  const instructorData = await getAdminInstructors({})
  const balance = await getBalance()
  return (
    <>
      <Header title='Dashboard' description='Welcome to your dashboard' />

      <div className='grid grid-cols-4 gap-4 mt-4'>
        <StatisticCard
          label='All courses'
          value={`${courseData.totalCourses}`}
          Icon={MonitorPlay}
        />

        <StatisticCard
          label='Reviews'
          value={`${reviewData.totalReviews}`}
          Icon={MessagesSquare}
        />
        <StatisticCard
          label='Total Sales'
          value={`${(balance / 100).toLocaleString('en-US', {
            style: 'currency',
            currency: 'USD',
          })}`}
          Icon={GrMoney}
        />

        <StatisticCard
          label='Instructors'
          value={`${instructorData.totalInstructor}`}
          Icon={User}
        />
      </div>

      <Header
        title='All Courses'
        description='Here are all the  courses you have'
      />

      <div className='grid grid-cols-3 gap-4 mt-4'>
        {courseData.courses.map(course => (
          <AdminCourseCard
            key={course._id}
            course={JSON.parse(JSON.stringify(course))}
          />
        ))}
      </div>

      <Header title='Reviews' description='Here are your latest reviews' />
      <div className='grid grid-cols-3 gap-4 mt-4'>
        {reviewData.reviews.map(review => (
          <InstructorReviewCard
            key={review._id}
            review={JSON.parse(JSON.stringify(review))}
            isAdmin
          />
        ))}
      </div>

      <Header title='Instructors' description='Here are your instructors' />
      <div className='grid grid-cols-4 gap-4 mt-4'>
        {instructorData.instructors.map(item => (
          <InstructorCard
            key={item._id}
            instructor={JSON.parse(JSON.stringify(item))}
          />
        ))}
      </div>
    </>
  )
}

export default Page
