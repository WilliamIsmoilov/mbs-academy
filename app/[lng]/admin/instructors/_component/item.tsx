'use client'

import {
  getNotifications,
  sendNotification,
} from '@/actions/notification.action'
import { updateUser } from '@/actions/user.action'
import { IUser } from '@/app.types'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { TableCell, TableRow } from '@/components/ui/table'
import useTranslate from '@/hooks/use-transalte'
import { MoreHorizontal } from 'lucide-react'
import { usePathname } from 'next/navigation'
import React from 'react'
import { toast } from 'sonner'

interface Props {
  item: IUser
}
const Item = ({ item }: Props) => {
  const pathname = usePathname()
  const t = useTranslate()

  const onRoleChange = async () => {
    const msg = item.role === 'instructor' ? 'Disapprove' : 'Approve'

    const isConfirmed = confirm(`Are you sure you want to ${msg} this user?`)

    if (isConfirmed) {
      const upd = updateUser({
        clerkId: item.clerkId,
        updatedUser: { role: item.role === 'user' ? 'instructor' : 'user' },
        path: pathname,
      })

      const not = sendNotification(
        item.clerkId,
        `'messageRoleChanged' ${item.role === 'user' ? 'instructor' : 'user'}`,
      )

      const promise = Promise.all([upd, not])

      toast.promise(promise, {
        loading: 'Loading...',
        success: `${msg} successfully.`,
        error: 'Error updating user. Please try again',
      })
    }
  }

  const onAdmin = async () => {
    const isConfirmed = confirm(
      `Are you sure you want to make this user an admin?`,
    )

    if (isConfirmed) {
      const upd = updateUser({
        clerkId: item.clerkId,
        updatedUser: { isAdmin: true },
        path: pathname,
      })

      const not = sendNotification(
        item.clerkId,
        item.isAdmin ? 'messageYoureNotAdmin' : 'messageYoureAdmin',
      )
      const promise = Promise.all([upd, not])

      toast.promise(promise, {
        loading: 'Loading...',
        success: ' Successfully.',
        error: 'Error updating user. Please try again',
      })
    }
  }

  const onDelete = async () => {
    const isConfirmed = confirm(
      `Are you sure you want to delete this user from instructors?`,
    )

    if (isConfirmed) {
      const upd = updateUser({
        clerkId: item.clerkId,
        updatedUser: { approvedInstructor: false, role: 'user' },
        path: pathname,
      })

      const not = sendNotification(item.clerkId, 'messageDeleteInstructor')

      const promise = Promise.all([upd, not])

      toast.promise(promise, {
        loading: 'Loading...',
        success: ' Successfully.',
        error: 'Error updating user. Please try again',
      })
    }
  }

  return (
    <TableRow>
      <TableCell className='capitalize p-6'>
        {item.isAdmin ? 'Admin/' : ''}
        {item.role}
      </TableCell>
      <TableCell>{item.email}</TableCell>
      <TableCell
        className='cursor-pointer text-primary hover:underline'
        onClick={() => window.open(item.website, '_blank')}
      >
        {item.website.replace(/^https?:\/\//, '')}
      </TableCell>

      <TableCell
        className='cursor-pointer text-primary hover:underline'
        onClick={() => window.open(item.youtube, '_blank')}
      >
        {item.youtube.replace(/^https?:\/\//, '')}
      </TableCell>

      <TableCell
        className='cursor-pointer text-primary hover:underline'
        onClick={() => window.open(item.github, '_blank')}
      >
        {item.github.replace(/^https?:\/\//, '')}
      </TableCell>

      <TableCell>{item.job}</TableCell>

      <TableCell className='text-right '>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button size={'icon'} variant={'ghost'}>
              <MoreHorizontal className='size-6' />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className='pr-4'>
            <DropdownMenuLabel>Menage</DropdownMenuLabel>

            <DropdownMenuSeparator />

            <DropdownMenuItem onClick={onRoleChange}>
              {item.role === 'instructor' ? 'Disapprove' : 'Approve'}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onAdmin}>
              {item.isAdmin ? 'Remove admin' : 'Make admin'}
            </DropdownMenuItem>
            <DropdownMenuItem variant='destructive' onClick={onDelete}>
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </TableCell>
    </TableRow>
  )
}

export default Item
