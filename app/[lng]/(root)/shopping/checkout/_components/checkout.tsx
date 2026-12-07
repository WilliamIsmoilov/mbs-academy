'use client'

import { purchaseCourse } from '@/actions/course.action'
import { payment } from '@/actions/payment.action'
import { ICard } from '@/app.types'
import FillLoading from '@/components/shared/fill-loading'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Field } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { useCart } from '@/hooks/use-carts'
import useTranslate from '@/hooks/use-transalte'
import { addressSchema } from '@/lib/validation'
import { useAuth } from '@clerk/nextjs'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  CardCvcElement,
  CardExpiryElement,
  CardNumberElement,
  useElements,
  useStripe,
} from '@stripe/react-stripe-js'
import { AlertCircle, ArrowRight } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useParams, useRouter } from 'next/navigation'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import z from 'zod'
import { Label } from '@/components/ui/label'
import stripe from '@/lib/stripe'

interface Props {
  cards: ICard[]
}
const Checkout = ({ cards }: Props) => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { resolvedTheme } = useTheme()
  const t = useTranslate()
  const { totalPrice, taxes, carts, clearCart } = useCart()
  const [radioValue, setRadioValue] = useState<string>('0')

  const elements = useElements()
  const stripe = useStripe()
  const { userId } = useAuth()
  const router = useRouter()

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
    if (!stripe || !elements) return null
    setLoading(true)

    const { address, city, fullName, zip } = values

    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: 'card',
      card: elements.getElement(CardNumberElement)!,
      billing_details: {
        name: fullName,
        address: { line1: address, city, postal_code: zip },
      },
    })

    if (error) {
      setLoading(false)
      setError(`${t('paymentError')}  ${error.message}`)
    } else {
      paymentIntent(paymentMethod.id)
    }
  }

  const paymentIntent = async (paymentMethod: string) => {
    if (!stripe || !elements) return null
    setLoading(true)

    const price = totalPrice() + taxes()
    const clientSecret = await payment(price, userId!, paymentMethod)

    const { error, paymentIntent } = await stripe.confirmCardPayment(
      clientSecret!,
    )

    if (error) {
      setLoading(false)
      setError(`${t('paymentError')} ${error.message}`)
    } else {
      for (const course of carts) {
        purchaseCourse(course._id, userId!)
      }
      router.push(`/shopping/success?pi=${paymentIntent.id}`)
      setTimeout(clearCart, 5000)
    }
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

      <RadioGroup onValueChange={setRadioValue} value={radioValue}>
        <div className='flex flex-col space-y-3'>
          {cards.map((card, i) => (
            <div
              key={card.id}
              className='flex items-center justify-between border bg-secondary p-4'
            >
              <div>
                <div className='flex items-center gap-2'>
                  <RadioGroupItem value={`${i}`} id={`${i}`} />
                  <Label
                    htmlFor={`${i}`}
                    className='font-spaceGrotesk font-bold capitalize'
                  >
                    {card.billing_details.name} |
                  </Label>
                  <p className='font-spaceGrotesk text-sm font-bold'>
                    {card.card.brand} {card.card.last4}
                  </p>
                </div>
                <div className='ml-6 font-spaceGrotesk text-sm font-bold'>
                  {t('expDate')} {card.card.exp_month}/{card.card.exp_year}
                </div>
              </div>

              {radioValue === `${i}` && (
                <div className='flex justify-end'>
                  <Button
                    className='group max-md:w-full'
                    type='button'
                    onClick={() => paymentIntent(card.id)}
                    disabled={loading}
                  >
                    <span>
                      {t('payNow')}{' '}
                      {(totalPrice() + taxes()).toLocaleString('en-US', {
                        style: 'currency',
                        currency: 'USD',
                      })}
                    </span>
                    <ArrowRight className='ml-1 size-4 transition-transform group-hover:translate-x-1' />
                  </Button>
                </div>
              )}
            </div>
          ))}

          <div className='flex items-center gap-2 border bg-secondary p-4'>
            <RadioGroupItem
              value={`${cards.length + 1}`}
              id={`${cards.length + 1}`}
            />
            <Label
              htmlFor={`${cards.length + 1}`}
              className='font-space-grotesk font-bold capitalize'
            >
              {t('newCreditCard')}
            </Label>
          </div>
        </div>
      </RadioGroup>

      {radioValue === `${cards.length + 1}` && (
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
              <CardCvcElement
                options={{ style: cardStyles, placeholder: 'CVC' }}
              />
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
      )}
    </>
  )
}

export default Checkout
