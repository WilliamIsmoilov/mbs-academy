import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import useTranslate from '@/hooks/use-transalte'
import { basicInstructorSchema } from '@/lib/validation'
import { useUser } from '@clerk/nextjs'
import { zodResolver } from '@hookform/resolvers/zod'
import React, { useEffect, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { toast } from 'sonner'
import z from 'zod'

interface Props {
  onHandler: (values: z.infer<typeof basicInstructorSchema>) => Promise<void>
}
const FirstForm = ({ onHandler }: Props) => {
  const { user } = useUser()
  const [loading, setLoading] = useState(false)
  const t = useTranslate()

  const form = useForm<z.infer<typeof basicInstructorSchema>>({
    resolver: zodResolver(basicInstructorSchema),
    defaultValues: { name: '', email: '', phone: '' },
  })

  useEffect(() => {
    if (user) {
      form.setValue('email', user.emailAddresses[0].emailAddress)
      form.setValue('name', user.fullName!)
    }
  }, [user])

  const onSubmit = (values: z.infer<typeof basicInstructorSchema>) => {
    const promise = onHandler(values)

    toast.promise(promise, {
      loading: t('loading'),
      success: t('successfully'),
      error: t('error'),
    })
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className='mt-4 space-y-3'>
      <Controller
        name='email'
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel>
              {t('emailAddress')} <span className='text-red-500'>*</span>
            </FieldLabel>
            <Input
              {...field}
              disabled={true}
              className='bg-primary/10'
              placeholder='example@mbs.com'
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <Controller
        name='name'
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel>
              {t('fullName')} <span className='text-red-500'>*</span>
            </FieldLabel>
            <Input
              {...field}
              className='bg-primary/10'
              placeholder='Michael Jackson'
            />
          </Field>
        )}
      />

      <Controller
        name='phone'
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel>
              {t('mobilePhone')} <span className='text-red-500'>*</span>
            </FieldLabel>
            <Input
              {...field}
              className='bg-primary/10'
              placeholder='1234-5678'
              type='number'
              aria-invalid={fieldState.invalid}
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <Button size={'sm'} type='submit' className='w-fit p-3 py-5'>
        <span> {t('nextStep')}</span>
      </Button>
    </form>
  )
}

export default FirstForm
