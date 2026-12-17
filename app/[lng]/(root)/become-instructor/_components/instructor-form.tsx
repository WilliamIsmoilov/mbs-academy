'use client'

import { Card, CardContent } from '@/components/ui/card'
import { useState } from 'react'
import FillLoading from '@/components/shared/fill-loading'
import { Progress } from '@/components/ui/progress'
import FirstForm from './first-form'
import {
  basicInstructorSchema,
  bioSchema,
  socialMediaSchema,
} from '@/lib/validation'
import z from 'zod'
import { updateUser } from '@/actions/user.action'
import { useAuth } from '@clerk/nextjs'
import FormHeader from '@/components/shared/form-header'
import SecondForm from './second-form'
import ThirdForm from './third-form'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import useTranslate from '@/hooks/use-transalte'
import { sendNotification } from '@/actions/notification.action'

const InstructorForm = () => {
  const [progress, setProgress] = useState(33)
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const { userId } = useAuth()
  const t = useTranslate()

  const firstForm = () => {
    const onSubmit = async (values: z.infer<typeof basicInstructorSchema>) => {
      setLoading(true)
      const data = { fullName: values.name, phone: values.phone }

      return updateUser({ clerkId: userId!, updatedUser: data })
        .then(() => {
          setProgress(66)
          setStep(2)
        })
        .finally(() => setLoading(false))
    }
    return (
      <>
        <FormHeader
          title={t('basicInformation')}
          desc={t('basicInformationDescription')}
        />

        <FirstForm onHandler={onSubmit} />
      </>
    )
  }

  const secondForm = () => {
    const onSubmit = async (values: z.infer<typeof socialMediaSchema>) => {
      setLoading(true)

      return updateUser({ clerkId: userId!, updatedUser: values })
        .then(() => {
          setProgress(100)
          setStep(3)
        })
        .finally(() => setLoading(false))
    }
    return (
      <>
        <FormHeader
          title={t('socialMedia')}
          desc={t('basicInformationDescription')}
        />

        <SecondForm onHandler={onSubmit} />
      </>
    )
  }

  const thirdForm = () => {
    const onSubmit = async (values: z.infer<typeof bioSchema>) => {
      setLoading(true)

      const upd = updateUser({
        clerkId: userId!,
        updatedUser: {
          ...values,
          approvedInstructor: true,
        },
      })
        .then(() => setStep(4))
        .finally(() => setLoading(false))

      const not = sendNotification(userId!, 'messageInstructorApproved')

      return Promise.all([upd, not])
    }
    return (
      <>
        <FormHeader
          title={t('bioAndProfile')}
          desc={t('basicInformationDescription')}
        />

        <ThirdForm onHandler={onSubmit} />
      </>
    )
  }

  const submissionContent = () => {
    return (
      <div className='flex flex-col items-center justify-center'>
        <Image
          src={'/assets/success.png'}
          alt='success'
          width={200}
          height={200}
          className='text-center'
        />
        <h1 className='font-space-grotesk text-xl font-bold'>
          {t('thanksSubmission')}
        </h1>
        <p className='text-center text-xs text-muted-foreground'>
          {t('thanksSubmissionDescription1')}
        </p>
        <p className='text-center text-xs text-muted-foreground'>
          {t('thanksSubmissionDescription2')}
        </p>
        <Button className='mt-2  w-fit p-3 py-5' asChild>
          <Link href={'/profile/notifications'}>
            <span>{t('notification')}</span>
          </Link>
        </Button>
      </div>
    )
  }
  return (
    <Card className='relative bg-linear-to-b from-background via-secondary to-background'>
      {loading && <FillLoading />}
      <CardContent className='py-2'>
        {step !== 4 && (
          <>
            <Progress value={progress} className='h-2' />
            <div className='my-2 grid grid-cols-3 '>
              <div></div>

              <div className='text-center font-spaceGrotesk font-bold'>
                {step}/3
              </div>

              <div />
            </div>
          </>
        )}

        {step === 1 && firstForm()}
        {step === 2 && secondForm()}
        {step === 3 && thirdForm()}
        {step === 4 && submissionContent()}
      </CardContent>
    </Card>
  )
}

export default InstructorForm
