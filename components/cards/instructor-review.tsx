'use client'

import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar'
import { Button } from '../ui/button'
import { Flag } from 'lucide-react'
import dynamic from 'next/dynamic'
import { IReview } from '@/app.types'
import { formatDistanceToNow } from 'date-fns'
import { cn } from '@/lib/utils'
import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { setFlag } from '@/actions/review.action'
import { toast } from 'sonner'
import { FaCheck } from 'react-icons/fa6'
import { FaTimes } from 'react-icons/fa'
import { sendNotification } from '@/actions/notification.action'
import useTranslate from '@/hooks/use-transalte'
const ReactStars = dynamic(() => import('react-stars'), { ssr: false })

interface Props {
  review: IReview
  isProfile?: boolean
  isAdmin?: boolean
}
const InstructorReviewCard = ({ review, isProfile, isAdmin }: Props) => {
  const [isLoading, setIsLoading] = useState(false)
  const pathname = usePathname()
  const t = useTranslate()
  const handleFlag = async () => {
    setIsLoading(true)
    const upd = setFlag(review._id, !review.isFlag, pathname).finally(() =>
      setIsLoading(false),
    )

    const not = sendNotification(review.user.clerkId, 'messageReviewFlagged')

    const promise = Promise.all([upd, not])

    toast.promise(promise, {
      loading: 'Loading...',
      success: 'Review flagged successfully',
      error: 'Error flagging review',
    })
  }
  return (
    <div
      className={cn(
        'relative flex gap-4 border-b pb-4 pt-2',
        isAdmin && 'bg-background p-2 rounded-md',
      )}
    >
      <div className='flex-1'>
        <div className='flex gap-3'>
          <Avatar>
            <AvatarImage src={review.user.picture} />
            <AvatarFallback className='uppercase'>
              {review.user.fullName}
            </AvatarFallback>
          </Avatar>

          <div className='flex flex-col'>
            <div className='font-spaceGrotesk text-sm'>
              {review.user.fullName}
              <span className='text-xs text-muted-foreground'>
                {formatDistanceToNow(new Date(review.createdAt))} ago
              </span>
            </div>
            <ReactStars value={4.5} edit={false} color2='#E59819' />

            <div className='font-spaceGrotesk font-bold'>
              {review.course.title}
            </div>
            <p className='text-sm text-muted-foreground'>{review.data}</p>
          </div>
        </div>
      </div>

      {isProfile ? (
        <Button variant={'ghost'} size={'icon'} className='self-start'>
          {review.isFlag ? <FaTimes /> : <FaCheck />}
        </Button>
      ) : (
        <Button
          variant={'ghost'}
          size={'icon'}
          className='self-start'
          onClick={handleFlag}
          disabled={isLoading}
        >
          <Flag
            className={cn(
              'text-muted-foreground',
              review.isFlag && 'fill-white',
            )}
          />
        </Button>
      )}
    </div>
  )
}

export default InstructorReviewCard
