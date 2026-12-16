import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import useTranslate from '@/hooks/use-transalte'
import { socialMediaSchema } from '@/lib/validation'
import { zodResolver } from '@hookform/resolvers/zod'

import { Controller, useForm } from 'react-hook-form'
import { toast } from 'sonner'
import z from 'zod'

interface Props {
  onHandler: (values: z.infer<typeof socialMediaSchema>) => Promise<void>
}
const SecondForm = ({ onHandler }: Props) => {
  const t = useTranslate()

  const form = useForm<z.infer<typeof socialMediaSchema>>({
    resolver: zodResolver(socialMediaSchema),
    defaultValues: { youtube: '', linkedIn: '', github: '', website: '' },
  })

  const onSubmit = (values: z.infer<typeof socialMediaSchema>) => {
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
        name='website'
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel>
              {t('portfolioWebsite')}
              <span className='text-red-500'>*</span>
            </FieldLabel>
            <Input
              {...field}
              className='bg-primary/10'
              placeholder='https://william.com'
              aria-invalid={fieldState.invalid}
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <Controller
        name='linkedIn'
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel>
              LinkedIn <span className='text-red-500'>*</span>
            </FieldLabel>
            <Input
              {...field}
              className='bg-primary/10'
              placeholder='https://linkedin.com/in/william'
              aria-invalid={fieldState.invalid}
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <Controller
        name='github'
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel>
              Github <span className='text-red-500'>*</span>
            </FieldLabel>
            <Input
              {...field}
              className='bg-primary/10'
              placeholder='https://github.com/WilliamIsmoilov'
              aria-invalid={fieldState.invalid}
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <Controller
        name='youtube'
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel>
              Youtube <span className='text-red-500'>*</span>
            </FieldLabel>
            <Input
              {...field}
              className='bg-primary/10'
              placeholder='https://youtube.com/william'
              aria-invalid={fieldState.invalid}
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <Button size={'sm'} type='submit' className='w-fit p-3 py-5'>
        <span>{t('nextStep')}</span>
      </Button>
    </form>
  )
}

export default SecondForm
