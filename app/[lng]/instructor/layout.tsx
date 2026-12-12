import { ChildProps } from '@/types/indeex'
import React from 'react'
import Navbar from '../../../components/shared/navbar'
import SideBar from '../../../components/shared/side-bar'

function Layout({ children }: ChildProps) {
  return (
    <>
      <Navbar isProfile />
      <SideBar page='instructor' />
      <main className='w-full pl-80 pt-[12vh] px-4'>
        <div className='size-full rounded-md bg-secondary px-4 pb-4'>
          {children}
        </div>
      </main>
    </>
  )
}

export default Layout
