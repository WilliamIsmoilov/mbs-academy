'use client'

import useRefresh from '@/hooks/use-refresh'
import React from 'react'
import { Dialog, DialogContent, DialogTitle } from '../ui/dialog'
import { Loader2 } from 'lucide-react'
import Countdown, { zeroPad } from 'react-countdown'

const RefreshModal = () => {
  const { isOpen } = useRefresh()

  const renderer = ({ seconds }: { seconds: number }) => (
    <span className='text-center font-spaceGrotesk text-5xl font-bold'>
      {zeroPad(seconds)}
    </span>
  )

  return (
    <Dialog open={isOpen}>
      <DialogTitle></DialogTitle>
      <DialogContent>
        <div className='mt-4 flex items-center justify-center gap-1 text-sm uppercase opacity-70'>
          <Loader2 className='size-4 animate-spin' />
          <span>Checking</span>
        </div>
        <h1 className='text-xl text-center font-spaceGrotesk font-medium'>
          Please wait untill we refresh your data!
        </h1>
        <Countdown
          date={Date.now() + 8000}
          renderer={renderer}
          onComplete={() => location.reload()}
        />
      </DialogContent>
    </Dialog>
  )
}

export default RefreshModal
