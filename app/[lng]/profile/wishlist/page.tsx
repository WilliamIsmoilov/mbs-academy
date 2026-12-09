import { getWishList } from '@/actions/course.action'
import CourseCard from '@/components/cards/course.card'
import Header from '@/components/shared/header'
import NoResult from '@/components/shared/no-result'
import { translation } from '@/i18n/server'
import { LngParams } from '@/types/indeex'
import { auth } from '@clerk/nextjs/server'

const Page = async ({ params }: LngParams) => {
  const { lng } = await params
  const { userId } = await auth()
  const { t } = await translation(lng)
  const courses = await getWishList(userId!)

  return (
    <>
      <Header title={t('settings')} description={t('settingsDescription')} />

      {courses.length === 0 && (
        <NoResult title={t('noWishlist')} desc={t('noWishlistDescription')} />
      )}
      <div className='mt-4 grid grid-cols-3 gap-4 max-md:grid-cols-1 pt-4'>
        {courses.map(course => {
          const data = JSON.parse(JSON.stringify(course))
          return <CourseCard key={course.id} {...data} />
        })}
      </div>
    </>
  )
}

export default Page
