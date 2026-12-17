'use client'

import { clearNotifications } from '@/actions/notification.action'
import FillLoading from '@/components/shared/fill-loading'
import { Button } from '@/components/ui/button'
import useTranslate from '@/hooks/use-transalte'
import { useAuth } from '@clerk/nextjs'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { toast } from 'sonner'

const ClearButton = () => {
  const pathname = usePathname()
  const { userId } = useAuth()
  const t = useTranslate()
  const [loading, setLoading] = useState(false)

  const handlerClear = () => {
    setLoading(true)
    const promise = clearNotifications(userId!, pathname)

    toast.promise(promise, {
      loading: t('loading'),
      success: t('successfully'),
      error: t('error'),
    })
    setLoading(false)
  }
  return (
    <Button
      className='relative mx-auto block font-spaceGrotesk font-semibold'
      size={'lg'}
      rounded={'full'}
      onClick={handlerClear}
      disabled={loading}
    >
      {loading && <FillLoading />}
      {t('clearAll')}
    </Button>
  )
}

export default ClearButton
