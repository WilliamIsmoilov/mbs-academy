import {
  addArchiveCourse,
  addFavouriteCourse,
  getUserCourseState,
  unArchiveCourse,
  unFavouriteCourse,
} from '@/actions/course.action'
import {
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu'
import { useReview } from '@/hooks/use-review'
import useTranslate from '@/hooks/use-transalte'
import { cn } from '@/lib/utils'
import { useAuth } from '@clerk/nextjs'
import { FolderArchive, Heart, Share2, Star } from 'lucide-react'
import { useParams, usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { toast } from 'sonner'

const DropdownContent = () => {
  const pathname = usePathname()
  const t = useTranslate()
  const { onOpen } = useReview()
  const { courseId } = useParams()
  const { userId } = useAuth()
  const [favourite, setFavourite] = useState(false)
  const [archive, setArchive] = useState(false)

  const onCopy = () => {
    const link = process.env.NEXT_PUBLIC_BASE_URL + pathname

    navigator.clipboard
      .writeText(link)
      .then(() => toast.success('Link copies to clipboard'))
  }

  const onAdd = (type: 'favourite' | 'archive') => {
    let promise

    if (type === 'favourite') {
      promise = addFavouriteCourse(`${courseId}`, userId!)
      setFavourite(true)
    } else {
      promise = addArchiveCourse(`${courseId}`, userId!)
      setArchive(true)
    }

    toast.promise(promise, {
      loading: 'Loading...',
      success: 'Successfully added!',
      error: 'Course already added to' + type + '!',
    })
  }

  const onRemove = (type: 'favourite' | 'archive') => {
    let promise

    if (type === 'favourite') {
      promise = unFavouriteCourse(`${courseId}`, userId!).then(() =>
        setFavourite(false),
      )
    } else {
      promise = unArchiveCourse(`${courseId}`, userId!)
      setArchive(false)
    }

    toast.promise(promise, {
      loading: 'Loading...',
      success: 'Successfully removed!',
      error: 'Course already removed from' + type + '!',
    })
  }

  useEffect(() => {
    if (!userId) return
    getUserCourseState(`${courseId}`, userId).then(res => {
      setFavourite(res.isFavourite)
      setArchive(res.isArchive)
    })
  }, [userId, courseId])

  return (
    <DropdownMenuContent className='w-[300px] mt-2'>
      <DropdownMenuItem
        className='cursor-pointer gap-2'
        onClick={() => {
          favourite ? onRemove('favourite') : onAdd('favourite')
        }}
      >
        <Heart
          size={20}
          className={cn(favourite ? 'fill-red-500 text-red-500' : '')}
        />
        <span>{t('favouriteCourse')}</span>
      </DropdownMenuItem>

      <DropdownMenuItem
        className='cursor-pointer gap-2'
        onClick={() => {
          archive ? onRemove('archive') : onAdd('archive')
        }}
      >
        <FolderArchive size={20} className={cn(archive && 'fill-blue-500')} />
        <span>{t('archiveCourse')}</span>
      </DropdownMenuItem>

      <DropdownMenuSeparator />

      <DropdownMenuItem className='cursor-pointer gap-2' onClick={onOpen}>
        <Star size={20} />
        <span>{t('evaluation')}</span>
      </DropdownMenuItem>

      <DropdownMenuItem className='cursor-pointer gap-2' onClick={onCopy}>
        <Share2 size={20} />
        <span>{t('share')}</span>
      </DropdownMenuItem>

      <DropdownMenuSeparator />

      <DropdownMenuItem className='cursor-pointer gap-2 opacity-50'>
        <span>{t('shareCourse')}</span>
      </DropdownMenuItem>
    </DropdownMenuContent>
  )
}

export default DropdownContent
