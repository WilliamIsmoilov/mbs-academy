import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import useTranslate from '@/hooks/use-transalte'
import { bioSchema, socialMediaSchema } from '@/lib/validation'
import { zodResolver } from '@hookform/resolvers/zod'

import { Controller, useForm } from 'react-hook-form'
import { toast } from 'sonner'
import z from 'zod'

interface Props {
  onHandler: (values: z.infer<typeof bioSchema>) => Promise<[void, void]>
}
const ThirdForm = ({ onHandler }: Props) => {
  const t = useTranslate()

  const form = useForm<z.infer<typeof bioSchema>>({
    resolver: zodResolver(bioSchema),
    defaultValues: { job: '', bio: '' },
  })

  const onSubmit = (values: z.infer<typeof bioSchema>) => {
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
        name='job'
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel>
              {t('yourJob')}
              <span className='text-red-500'>*</span>
            </FieldLabel>
            <Input
              {...field}
              className='bg-primary/10'
              placeholder='Software Engineer'
            />
          </Field>
        )}
      />

      <Controller
        name='bio'
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel>
              {t('bio')} <span className='text-red-500'>*</span>
            </FieldLabel>
            <Textarea
              {...field}
              className='bg-primary/10 h-32 resize-none'
              placeholder={t('bioPlaceholder')}
            />
          </Field>
        )}
      />

      <Button size={'sm'} type='submit' className='w-fit p-3 py-5'>
        <span>{t('nextStep')}</span>
      </Button>
    </form>
  )
}

export default ThirdForm
