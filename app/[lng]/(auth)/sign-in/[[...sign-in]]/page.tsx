'use client'

import { SignIn } from '@clerk/nextjs'
import React, { Suspense } from 'react'

const Page = () => {
  return (
    <Suspense>
      <SignIn
        path='/:lng/sign-in'
        fallbackRedirectUrl={'/:lng/'}
        afterSignOutUrl={'/:lng/'}
      />
    </Suspense>
  )
}

export default Page
