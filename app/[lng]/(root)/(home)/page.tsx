import Hero from './_components/hero'
import FeaturedCourses from './_components/featured-courses'
import Categories from './_components/categories'
import Instructor from './_components/instructor'
import LearningJourney from './_components/learning-journey'
import { getFeaturedCourses } from '@/actions/course.action'
import { getAdminInstructors } from '@/actions/user.action'

const HomePage = async () => {
  const courses = await getFeaturedCourses()
  const instructorData = await getAdminInstructors({ pageSize: 4 })

  return (
    <>
      <Hero />
      <FeaturedCourses courses={JSON.parse(JSON.stringify(courses))} />
      <Categories />
      <Instructor
        instructors={JSON.parse(JSON.stringify(instructorData.instructors))}
      />
      <LearningJourney />
    </>
  )
}

export default HomePage
