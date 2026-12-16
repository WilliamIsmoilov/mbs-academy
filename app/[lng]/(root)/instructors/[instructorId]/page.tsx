import { getCourses } from '@/actions/course.action'
import { getUserById } from '@/actions/user.action'
import { SearchParamsProps } from '@/app.types'
import CourseCard from '@/components/cards/course.card'
import NoResult from '@/components/shared/no-result'
import TopBar from '@/components/shared/top-bar'
import { translation } from '@/i18n/server'
import Image from 'next/image'
import { FaList } from 'react-icons/fa'
import { PiStudentBold } from 'react-icons/pi'
import SocialMedia from './_components/social-media'

interface Props extends SearchParamsProps {
  params: Promise<{ lng: string; instructorId: string }>
}

const Page = async ({ params, searchParams }: Props) => {
  const number = await searchParams
  const { lng } = await params
  const { t } = await translation(lng)
  const { pi } = await searchParams
  const { instructorId } = await params
  const page = number.page ? +number.page : 1

  const user = await getUserById(instructorId)

  const result = await getCourses({
    clerkId: instructorId,
    page,
    pageSize: 6,
  })

  return (
    <>
      <TopBar label='Single Instructor' extra={user.fullName} />

      <div className='container mx-auto mt-12 max-w-6xl'>
        <div className='mt-6 flex items-center gap-6 max-md:flex-col'>
          <Image
            src={user.picture}
            alt={user.fullName}
            width='155'
            height='155'
            className='rounded-md max-md:self-start'
          />
          <div className='flex flex-1 flex-col space-y-2'>
            <h2 className='font-space-grotesk text-3xl font-bold'>
              {user.fullName}
            </h2>
            <p className='line-clamp-2 text-muted-foreground'>{user.bio}</p>
            <div className='flex items-center gap-4'>
              <div className='flex items-center gap-1'>
                <PiStudentBold />
                <span className='font-space-grotesk font-bold'>
                  {result.totalStudents} Students
                </span>
              </div>
              <div className='flex items-center gap-1'>
                <FaList />
                <span className='font-space-grotesk font-bold'>
                  {result.totalCourses} Courses
                </span>
              </div>
            </div>
            <SocialMedia user={JSON.parse(JSON.stringify(user))} />
          </div>
        </div>

        <h1 className='mt-4 text-center font-space-grotesk text-4xl font-bold'>
          All Courses
        </h1>

        {result.courses.length === 0 && (
          <NoResult title={t('noCourses')} desc={t('noCourseDescription')} />
        )}

        <div className='mt-2 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3'>
          {result.courses.map((course, index) => {
            const data = JSON.parse(JSON.stringify(course))
            return <CourseCard key={index} {...data} />
          })}
        </div>
      </div>
    </>
  )
}

export default Page
