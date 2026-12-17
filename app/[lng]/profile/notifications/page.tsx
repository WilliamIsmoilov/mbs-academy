import { getNotifications } from '@/actions/notification.action'
import NotificationCard from '@/components/cards/notification.card'
import Header from '@/components/shared/header'
import NoResult from '@/components/shared/no-result'
import { translation } from '@/i18n/server'
import { LngParams } from '@/types/indeex'
import { auth } from '@clerk/nextjs/server'
import ClearButton from './_components/clear-button'

const Page = async ({ params }: LngParams) => {
  const { lng } = await params
  const { t } = await translation(lng)
  const { userId } = await auth()
  const notifications = await getNotifications(userId!)

  return (
    <>
      <Header
        title={t('notifications')}
        description={t('notificationDescription')}
      />

      <div className='mt-4 flex flex-col space-y-2'>
        {notifications.length === 0 && (
          <NoResult
            title={t('noNotifications')}
            desc={t('noNotificationsDescription')}
          />
        )}
        {notifications.map(n => (
          <NotificationCard key={n._id} item={JSON.parse(JSON.stringify(n))} />
        ))}
        {notifications.length > 0 && <ClearButton />}
      </div>
    </>
  )
}

export default Page
