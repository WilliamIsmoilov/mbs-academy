import TopBar from '@/components/shared/top-bar'
import { translation } from '@/i18n/server'
import { LngParams } from '@/types/indeex'
import React from 'react'
import CheckoutElement from './_components/checkout-element'
import { auth } from '@clerk/nextjs/server'
import { getCustomerCards } from '@/actions/customer.action'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'MBS Academy | Checkout',
  description: 'Course purchase page',
}

const Page = async ({ params }: LngParams) => {
  const { lng } = await params
  const { userId } = await auth()
  const { t } = await translation(lng)

  const cards = await getCustomerCards(userId!)

  return (
    <>
      <TopBar label={'shoppingCart'} extra={t('checkout')} />
      <CheckoutElement cards={JSON.parse(JSON.stringify(cards))} />
    </>
  )
}

export default Page
