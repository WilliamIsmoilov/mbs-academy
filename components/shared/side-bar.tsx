'use client'

import { INavlinks } from '@/app.types'
import { Button } from '@/components/ui/button'
import { adminNavLinks, instructorNavLinks, profileNavLinks } from '@/constants'
import useTranslate from '@/hooks/use-transalte'
import { LogOut } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface Props {
  page: 'admin' | 'instructor' | 'user'
}
const SideBar = ({ page }: Props) => {
  const t = useTranslate()
  const pathname = usePathname()

  const getNavLinks = () => {
    if (page === 'admin') {
      return adminNavLinks
    } else if (page === 'instructor') {
      return instructorNavLinks
    } else {
      return profileNavLinks
    }
  }
  return (
    <div className='fixed inset-0 mt-[10vh] h-[90vh] w-75 pl-6 max-md:w-25'>
      <div className='container mt-6'>
        <div className='flex flex-col space-y-3'>
          {getNavLinks().map(item => (
            <Link key={item.route} href={item.route}>
              <Button
                className='flex w-full justify-start gap-2 max-md:w-fit max-md:justify-center'
                variant={
                  pathname.slice(3) === item.route ? 'secondary' : 'ghost'
                }
              >
                <item.icon className='size-5 text-muted-foreground' />
                <span className='max-md:hidden'>{t(item.label)}</span>
              </Button>
            </Link>
          ))}
          <Button
            className='flex w-full justify-start gap-2 max-md:w-fit md:hidden'
            variant={'destructive'}
          >
            <Link href={'/'}>
              <LogOut className='size-5 text-muted-foreground' />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}

export default SideBar
