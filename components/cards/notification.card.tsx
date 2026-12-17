'use client'

import { INotification } from '@/app.types'

import { getTimeLocale } from '@/lib/utils'
import { format } from 'date-fns'
import { useParams, usePathname } from 'next/navigation'
import { Button } from '../ui/button'
import { Trash2 } from 'lucide-react'
import { IoIosNotifications } from 'react-icons/io'
import { deleteNotifcation } from '@/actions/notification.action'
import { toast } from 'sonner'
import useTranslate from '@/hooks/use-transalte'

interface Props {
  item: INotification
}

const NotificationCard = ({ item }: Props) => {
  const { lng } = useParams()
  const pathname = usePathname()
  const t = useTranslate()

  const handleDelete = () => {
    const promise = deleteNotifcation(item._id, pathname)

    toast.promise(promise, {
      loading: t('loading'),
      success: t('successfully'),
      error: t('error'),
    })
  }
  console.log(item.message, lng)
  return (
    <div className='group flex items-center justify-between border-t bg-background/50 p-2'>
      <div>
        <div className='flex items-center font-space-grotesk font-semibold'>
          <IoIosNotifications />
          <div className='flex gap-1'>
            {item.message.split(' ').map(c => (
              <span key={c}>{t(c)}</span>
            ))}
          </div>
        </div>
        <p className='text-sm text-gray-400'>
          {format(new Date(item.createdAt), 'MMMM dd, yyyy', {
            locale: getTimeLocale(`${lng}`),
          })}
        </p>
      </div>
      <Button
        size={'icon'}
        variant={'destructive'}
        className='size-8 opacity-0 transition-all group-hover:opacity-100'
        onClick={handleDelete}
      >
        <Trash2 className='size-4' />
      </Button>
    </div>
  )
}

export default NotificationCard
