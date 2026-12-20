'use client'

import { SignUp } from '@clerk/nextjs'
import { Suspense } from 'react'

export default function Page() {
  return (
    <Suspense>
      <SignUp
        path='/:lng/sign-up'
        fallbackRedirectUrl={'/:lng/'}
        afterSignOutUrl={'/:lng/'}
      />
    </Suspense>
  )
}
