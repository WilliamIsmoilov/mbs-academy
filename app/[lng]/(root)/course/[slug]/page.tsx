import TopBar from '@/components/shared/top-bar'
import Hero from './_components/hero'
import Overview from './_components/overview'
import Description from './_components/description'
import { Separator } from '@/components/ui/separator'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import CourseCard from '@/components/cards/course.card'
import { translation } from '@/i18n/server'
import { ICourse } from '@/app.types'
import {
  getDetailedCourse,
  getFeaturedCourses,
  getIsPurchased,
} from '@/actions/course.action'
import { auth } from '@clerk/nextjs/server'
import { Metadata, ResolvingMetadata } from 'next'

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string; lng: string }> },
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { slug } = await params
  const course = await getDetailedCourse(slug)

  if (!course) return { title: 'Course not found' }

  return {
    title: course.title,
    description: course.description,
    openGraph: {
      images: course.previewImage,
      title: course.title,
      description: course.description,
    },
    keywords: course.tags,
  }
}

interface Props {
  params: Promise<{ lng: string; slug: string }>
}

const Page = async ({ params }: Props) => {
  const { lng, slug } = await params
  const { userId } = await auth()
  const { t } = await translation(lng)
  const courseJSON = await getDetailedCourse(slug)
  const coursesJSON = await getFeaturedCourses()
  const course = JSON.parse(JSON.stringify(courseJSON))
  const courses = JSON.parse(JSON.stringify(coursesJSON))

  let isPurchased
  if (userId) {
    isPurchased = await getIsPurchased(userId!, slug)
  }
  return (
    <>
      <TopBar label='allCourses' extra='Full Courses ReactJS' />

      <div className='container mx-auto max-w-6xl max-md:px-4'>
        <div className='grid grid-cols-3 gap-4 pt-12'>
          <div className='col-span-2 max-lg:col-span-3'>
            <Hero {...course} />
            <Overview {...course} />
          </div>
          <div className='col-span-1 max-lg:col-span-3'>
            <Description course={course} isPurchased={!!isPurchased} />
          </div>
        </div>

        <Separator className='my-12' />

        <h1 className='font-spaceGrotesk text-4xl font-bold'>
          {t('youMayLike')}
        </h1>

        <Carousel opts={{ align: 'start' }} className='mt-6 w-full'>
          <CarouselContent className='w-full'>
            {courses.map((course: ICourse) => (
              <CarouselItem
                key={course.title}
                className='md:basis-1/2 lg:basis-1/3'
              >
                <CourseCard {...course} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </>
  )
}

export default Page
