import TopBar from '@/components/shared/top-bar'

import { getAllCourses } from '@/actions/course.action'
import { SearchParamsProps } from '@/app.types'
import AllCourses from './_components/all-courses'
import { Suspense } from 'react'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'MBS Academy | All Courses',
  description:
    'A list of all the courses available on our platform. Find the course that suits you and start learning!',
}

const page = async ({ searchParams }: SearchParamsProps) => {
  const params = await searchParams
  const resultJSON = await getAllCourses({
    page: params.page ? +params.page : 1,
    filter: params.filter,
    searchQuery: params.q,
  })
  const result = JSON.parse(JSON.stringify(resultJSON))

  return (
    <>
      <TopBar label='allCourses' description='allCourseDescription' />
      <Suspense fallback={null}>
        <AllCourses result={result} />
      </Suspense>
    </>
  )
}

export default page
