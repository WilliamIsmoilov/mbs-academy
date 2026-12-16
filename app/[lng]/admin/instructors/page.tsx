'use server'

import { getInstructorsByAdmin } from '@/actions/user.action'
import Header from '@/components/shared/header'
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import Item from './_component/item'

const Page = async () => {
  const instructors = await getInstructorsByAdmin()
  console.log(instructors)

  return (
    <>
      <Header
        title='Instructors'
        description='Approve or disapprove them. You can also give them the admin role.'
      />

      <Table className='mt-4 bg-background rounded-sm'>
        <TableHeader>
          <TableRow>
            <TableHead className='w-25'>Role</TableHead>
            <TableHead className='w-25'>Email</TableHead>
            <TableHead className='w-25'>Portfolio</TableHead>
            <TableHead className='w-25'>YouTube</TableHead>
            <TableHead className='w-25'>Github</TableHead>
            <TableHead>Job</TableHead>
            <TableHead className='text-right'>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {instructors.map(instructor => (
            <Item
              key={instructor._id}
              item={JSON.parse(JSON.stringify(instructor))}
            />
          ))}
        </TableBody>
      </Table>
    </>
  )
}

export default Page
