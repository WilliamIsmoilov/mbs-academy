import { getStudentCourse } from '@/actions/course.action'
import { getCustomerCards } from '@/actions/customer.action'
import CreditCard from '@/components/cards/credit.card'
import ProgressCourseCard from '@/components/cards/progress-course.card'
import StatisticCard from '@/components/cards/statistics.card'
import Header from '@/components/shared/header'
import { translation } from '@/i18n/server'
import { LngParams } from '@/types/indeex'
import { auth } from '@clerk/nextjs/server'
import { Club, MonitorPlay } from 'lucide-react'
import { GrMoney } from 'react-icons/gr'

const Page = async ({ params }: LngParams) => {
  const { lng } = await params
  const { t } = await translation(lng)
  const { userId } = await auth()
  const data = await getStudentCourse(userId!)
  const cards = await getCustomerCards(userId!)

  return (
    <>
      <Header title={t('dashboard')} description={t('welcomeDashboard')} />

      <div className='mt-4 grid grid-cols-3 gap-4 max-md:grid-cols-1'>
        <StatisticCard
          label={t('myCourses')}
          value={`${data.allCourses.length}`}
          Icon={MonitorPlay}
        />
        <StatisticCard
          label={t('expenses')}
          value={`${data.expences.toLocaleString('en-US', {
            style: 'currency',
            currency: 'USD',
          })}`}
          Icon={GrMoney}
        />
        <StatisticCard
          label={t('cards')}
          value={`${cards.length}`}
          Icon={Club}
        />
      </div>

      <Header title={t('myCourses')} description={t('myCoursesDescription')} />
      <div className='mt-4 grid grid-cols-3 gap-4 max-md:grid-cols-1'>
        {data.allCourses
          .map(item => (
            <ProgressCourseCard
              key={item._id}
              course={JSON.parse(JSON.stringify(item.course))}
              progress={item.progress}
            />
          ))
          .splice(0, 3)}
      </div>

      <Header
        title={t('bankAccounts')}
        description={t('bankAccountsDescription')}
      />
      <div className='mt-4 grid grid-cols-2 gap-8 max-md:grid-cols-1'>
        {cards
          .map(card => (
            <CreditCard key={card.id} card={JSON.parse(JSON.stringify(card))} />
          ))
          .splice(0, 2)}
      </div>
    </>
  )
}

export default Page
