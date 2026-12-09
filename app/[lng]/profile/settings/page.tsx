'use client'

import Header from '@/components/shared/header'
import useTranslate from '@/hooks/use-transalte'
import { UserProfile } from '@clerk/nextjs'
import { useTheme } from 'next-themes'

const Page = () => {
  const { resolvedTheme } = useTheme()
  const t = useTranslate()
  return (
    <>
      <Header title={t('settings')} description={t('settingsDescription')} />

      <div className='mt-4'>
        <UserProfile routing='hash' />
      </div>
    </>
  )
}

export default Page
