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

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!,
)

interface Props {
  cards: ICard[]
}
const CheckoutElement = ({ cards }: Props) => {
  const t = useTranslate()
  const { totalPrice, taxes, carts } = useCart()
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
              <Checkout cards={cards} />
            </Elements>
          </CardContent>
        </Card>

        <div className='flex flex-col space-y-3'>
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
                  {totalPrice().toLocaleString('en-US', {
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
                  {(totalPrice() + taxes()).toLocaleString('en-US', {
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
