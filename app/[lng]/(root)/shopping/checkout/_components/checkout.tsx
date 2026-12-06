'use client'

import { payment } from '@/actions/payment.action'
import FillLoading from '@/components/shared/fill-loading'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Field } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { useCart } from '@/hooks/use-carts'
import useTranslate from '@/hooks/use-transalte'
import { addressSchema } from '@/lib/validation'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  CardCvcElement,
  CardExpiryElement,
  CardNumberElement,
} from '@stripe/react-stripe-js'
import { AlertCircle } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import z from 'zod'

const Checkout = () => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { resolvedTheme } = useTheme()
  const t = useTranslate()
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
    await payment(2000)
  }
  return (
    <>
      {loading && <FillLoading />}
      {error && (
        <Alert>
          <AlertCircle className='size-4' />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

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
            <span>
              {t('payNow')}{' '}
              {(totalPrice() + taxes()).toLocaleString('en-US', {
                style: 'currency',
                currency: 'USD',
              })}
            </span>
          </Button>
        </form>
      </div>
    </>
  )
}

export default Checkout
