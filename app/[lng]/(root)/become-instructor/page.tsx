import TopBar from '@/components/shared/top-bar'
import Image from 'next/image'
import InstructorForm from './_components/instructor-form'
import { LngParams } from '@/types/indeex'
import { translation } from '@/i18n/server'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'MBS Academy | Become Instructor',
  description:
    'Leave your request to become instructor in the platform. Make the course that fits you and start teaching!',
}

const Page = async ({ params }: LngParams) => {
  const { lng } = await params
  const { t } = await translation(lng)
  return (
    <>
      <TopBar
        label='becomeInstructor2'
        description='becomeInstructorDescription'
      />

      <div className='container mx-auto mt-12 min-h-[50vh] max-w-6xl'>
        <div className='grid grid-cols-2 gap-2'>
          <InstructorForm />

          <Image
            src={'/assets/instructor.png'}
            alt='Instructor'
            width={430}
            height={430}
            className='self-end justify-self-end'
          />
        </div>
      </div>
    </>
  )
}

export default Page
