'use client'
import {
  CardCvcElement,
  CardExpiryElement,
  CardNumberElement,
} from '@stripe/react-stripe-js'
import { Controller, useForm } from 'react-hook-form'
import { Field } from '../ui/field'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { useTheme } from 'next-themes'
import { addressSchema } from '@/lib/validation'
import { zodResolver } from '@hookform/resolvers/zod'
import z from 'zod'
import useTranslate from '@/hooks/use-transalte'
import { useState } from 'react'
import { useCart } from '@/hooks/use-carts'
import { ArrowRight } from 'lucide-react'

interface Props {
  onHandler: (
    values: z.infer<typeof addressSchema>,
  ) => Promise<null | undefined>
  isProfile?: boolean
}
const PaymentForm = ({ onHandler, isProfile }: Props) => {
  const t = useTranslate()
  const { resolvedTheme } = useTheme()
  const [loading, setLoading] = useState(false)
  const { totalPrice, taxes } = useCart()

  const cardStyles = {
    base: {
      color: resolvedTheme === 'light' ? '#000' : '#fff',
      fontSmoothing: 'antialiased',
      fontSize: '16px',
      '::placeholder': {
        color:
          resolvedTheme === 'light' ? 'rgba(0,0,0,.5)' : 'rgba(255,255,255,.4)',
        opacity: '0.7',
      },
    },
    isvalid: {
      color: '#fa755a',
      iconColor: '#fa755a',
    },
  }

  const form = useForm<z.infer<typeof addressSchema>>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      fullName: '',
      address: '',
      city: '',
      zip: '',
    },
  })

  const onSubmit = async (values: z.infer<typeof addressSchema>) => {
    setLoading(true)

    onHandler(values).finally(() => setLoading(false))
  }
  return (
    <>
      <div className='flex gap-2 mt-4'>
        <div className='w-[60%] rounded-md border bg-secondary px-2 py-3'>
          <CardNumberElement
            options={{
              style: cardStyles,
              placeholder: 'xxxx xxxx xxxx xxxx',
              showIcon: true,
            }}
          />
        </div>

        <div className='w-[20%] rounded-md border bg-secondary px-2 py-3'>
          <CardExpiryElement options={{ style: cardStyles }} />
        </div>

        <div className='w-[20%] rounded-md border bg-secondary px-2 py-3'>
          <CardCvcElement options={{ style: cardStyles, placeholder: 'CVC' }} />
        </div>
      </div>

      <div className='mt-2'>
        <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-3'>
          {' '}
          <Controller
            name='fullName'
            control={form.control}
            render={({ field }) => (
              <Field>
                <Input
                  className='h-11 bg-secondary'
                  placeholder={t('fullName')}
                  disabled={loading}
                  {...field}
                />
              </Field>
            )}
          />
          <Controller
            name='address'
            control={form.control}
            render={({ field }) => (
              <Field>
                <Input
                  className='h-11 bg-secondary'
                  placeholder={t('address')}
                  disabled={loading}
                  {...field}
                />
              </Field>
            )}
          />
          <div className=' grid grid-cols-2 gap-2'>
            <Controller
              name='city'
              control={form.control}
              render={({ field }) => (
                <Field>
                  <Input
                    className='h-11 bg-secondary'
                    placeholder={t('city')}
                    disabled={loading}
                    {...field}
                  />
                </Field>
              )}
            />

            <Controller
              name='zip'
              control={form.control}
              render={({ field }) => (
                <Field>
                  <Input
                    className='h-11 bg-secondary'
                    placeholder={t('zipCode')}
                    disabled={loading}
                    {...field}
                  />
                </Field>
              )}
            />
          </div>
          <Button
            disabled={loading}
            type='submit'
            className='group h-11 max-md:w-full'
          >
            {isProfile ? (
              <span>{t('submit')}</span>
            ) : (
              <span>
                {t('payNow')}{' '}
                {(totalPrice() + taxes()).toLocaleString('en-US', {
                  style: 'currency',
                  currency: 'USD',
                })}
              </span>
            )}

            <ArrowRight className='ml-1 size-4 transition-transform group-hover:translate-x-1' />
          </Button>
        </form>
      </div>
    </>
  )
}

export default PaymentForm
