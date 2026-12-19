'use client'

import { Bell } from 'lucide-react'
import { Button } from '../ui/button'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { getCount } from '@/actions/notification.action'
import { useAuth } from '@clerk/nextjs'

const Notification = () => {
  const [count, setCount] = useState(0)
  const { userId } = useAuth()

  useEffect(() => {
    const fetchCount = async () => {
      try {
        const data = await getCount(userId!)
        setCount(data)
      } catch (error) {
        setCount(0)
      }
    }

    userId && fetchCount()
  }, [userId])

  return (
    <Button
      aria-label='notification'
      size={'icon'}
      variant={count === 0 ? 'ghost' : 'secondary'}
      asChild
      className='relative'
    >
      <Link href={'/profile/notifications'} aria-label='notification'>
        <Bell />
        {count > 0 && (
          <div className='absolute -right-2 -top-2 flex size-5 items-center justify-center rounded-full bg-destructive'>
            {count}
          </div>
        )}
      </Link>
    </Button>
  )
}

export default Notification
