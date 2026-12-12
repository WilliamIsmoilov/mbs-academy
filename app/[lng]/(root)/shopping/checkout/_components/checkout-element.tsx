'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { useCart } from '@/hooks/use-carts'
import useTranslate from '@/hooks/use-transalte'
import { loadStripe } from '@stripe/stripe-js'
import { Elements } from '@stripe/react-stripe-js'
import Image from 'next/image'
import Checkout from './checkout'
import { ICard } from '@/app.types'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import z from 'zod'
import { couponSchema } from '@/lib/validation'
import { Field, FieldError } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { applyCoupon } from '@/actions/payment.action'
import FillLoading from '@/components/shared/fill-loading'
import { X } from 'lucide-react'

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!,
)

interface Props {
  cards: ICard[]
}
const CheckoutElement = ({ cards }: Props) => {
  const t = useTranslate()
  const { totalPrice, taxes, carts } = useCart()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [coupon, setCoupon] = useState(0)

  const form = useForm<z.infer<typeof couponSchema>>({
    resolver: zodResolver(couponSchema),
    defaultValues: { code: '' },
  })
  const onSubmit = async ({ code }: z.infer<typeof couponSchema>) => {
    setLoading(true)
    try {
      const res = await applyCoupon(code)

      if (res.valid) {
        setCoupon(res.percent_off)
      }
    } catch (err) {
      const result = err as Error
      setError(result.message.replace(/^\[req_\w+\]\s*/, ''))
      setTimeout(() => setError(''), 5000)
      setLoading(false)
    } finally {
      setLoading(false)
    }
  }

  const onRemove = () => setCoupon(0)

  return (
    <div className='container mx-auto mt-12 max-w-6xl'>
      <div className='grid grid-cols-3 gap-2 max-md:grid-cols-1'>
        <Card className='relative col-span-2 bg-linear-to-t from-secondary to-background'>
          <CardContent className='py-4'>
            <h1 className='font-spaceGrotesk text-2xl font-bold'>
              {t('checkout')}
            </h1>
            <p className='text-sm text-muted-foreground'>{t('fillDetails')}</p>

            <Elements stripe={stripePromise}>
              <Checkout cards={cards} coupon={coupon} />
            </Elements>
          </CardContent>
        </Card>

        <div className='flex flex-col space-y-3'>
          <Card className='bg-linear-to-b from-secondary to-background relative'>
            {loading && <FillLoading />}
            <CardContent className='py-4'>
              <h1 className='font-spaceGrotesk text-2xl font-bold'>
                Apply coupon
              </h1>
              <p className='text-sm text-muted-foreground'>
                Enter your coupon code if you have one to use it.
              </p>

              {coupon > 0 && (
                <div className='mt-2 flex items-center justify-between rounded-md border border-green-500/30 bg-green-500/10 p-2'>
                  <p className='font-space-grotesk text-sm font-bold text-green-500'>
                    {t('appliedCoupon')}: {coupon}%
                  </p>
                  <Button
                    onClick={() => onRemove()}
                    size={'icon'}
                    className='size-6'
                    variant={'ghost'}
                  >
                    <X className='size-4' />
                  </Button>
                </div>
              )}

              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className='mt-2 flex items-center space-x-2'
              >
                <Controller
                  name='code'
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <Input
                        disabled={loading || coupon > 0}
                        className='h-10 '
                        {...field}
                        aria-invalid={fieldState.invalid}
                        placeholder='Coupon code'
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />

                <Button
                  size={'sm'}
                  type='submit'
                  disabled={loading || coupon > 0}
                >
                  Apply
                </Button>
              </form>

              {error && (
                <p className='mt-1 font-spaceGrotesk text-sm font-bold text-red-500'>
                  {error}
                </p>
              )}
            </CardContent>
          </Card>

          <Card className='bg-linear-to-b from-secondary to-background'>
            <CardContent className='py-4'>
              <h1 className='font-spaceGrotesk text-2xl font-bold'>
                {t('order')}
              </h1>
              <p className='text-sm text-muted-foreground'>
                {t('reviewItems')}
              </p>

              <div className='mt-4 flex flex-col space-y-3'>
                {carts.map(item => (
                  <div
                    key={item._id}
                    className='flex items-center justify-between border-b pb-2'
                  >
                    <div className='flex items-center gap-2'>
                      <div className='relative size-12 rounded-md bg-gray-300'>
                        <Image
                          src={item.previewImage}
                          alt={item.title}
                          fill
                          className='object-cover'
                        />
                      </div>
                      <h1 className='font-spaceGrotesk font-bold'>
                        {item.title}
                      </h1>
                    </div>

                    <div className='flex items-center gap-2'>
                      <h1 className='font-spaceGrotesk text-sm font-bold'>
                        {item.currentPrice.toLocaleString('en-US', {
                          style: 'currency',
                          currency: 'USD',
                        })}
                      </h1>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className='bg-linear-to-b from-secondary to-background'>
            <CardContent className='py-4'>
              <h1 className='font-spaceGrotesk text-2xl font-bold'>
                {t('results')}
              </h1>
              <p className='text-sm text-muted-foreground'>
                {t('controlsResult')}
              </p>

              <Separator className='my-3' />

              <div className='flex items-center justify-between text-sm'>
                <div className='font-spaceGrotesk font-bold'>
                  {t('subtotal')}
                </div>
                <div className='font-medium'>
                  {totalPrice(coupon).toLocaleString('en-US', {
                    style: 'currency',
                    currency: 'USD',
                  })}
                </div>
              </div>

              <div className='flex items-center justify-between text-sm'>
                <div className='font-spaceGrotesk font-bold'>{t('taxes')}</div>
                <div className='font-medium'>
                  {taxes().toLocaleString('en-US', {
                    style: 'currency',
                    currency: 'USD',
                  })}
                </div>
              </div>

              <div className='flex items-center justify-between text-sm'>
                <div className='font-spaceGrotesk font-bold'>{t('total')}</div>
                <div className='font-medium'>
                  {(totalPrice(coupon) + taxes()).toLocaleString('en-US', {
                    style: 'currency',
                    currency: 'USD',
                  })}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default CheckoutElement
