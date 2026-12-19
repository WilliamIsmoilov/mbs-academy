'use client'

import { useTheme } from 'next-themes'
import { Button } from '../ui/button'
import { Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'

//client component
// 1 hook ishlatilsa client component
// 2 click bolsa client component

const ModeToggle = () => {
  const [mount, setMount] = useState(false)
  const { setTheme, resolvedTheme } = useTheme()

  useEffect(() => {
    setMount(true)
  }, [])

  return mount && resolvedTheme === 'dark' ? (
    <Button
      size={'icon'}
      variant={'ghost'}
      onClick={() => setTheme('light')}
      aria-label='mode-toggle-to-light'
    >
      <Sun />
    </Button>
  ) : (
    <Button
      size={'icon'}
      variant={'ghost'}
      onClick={() => setTheme('dark')}
      aria-label='mode-toggle-to-dark'
    >
      <Moon />
    </Button>
  )
}

export default ModeToggle
