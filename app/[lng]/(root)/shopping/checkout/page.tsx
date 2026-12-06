import TopBar from '@/components/shared/top-bar'
import { translation } from '@/i18n/server'
import { LngParams } from '@/types/indeex'
import React from 'react'
import CheckoutElement from './_components/checkout-element'

const Page = async ({ params }: LngParams) => {
  const { lng } = await params
  const { t } = await translation(lng)
  return (
    <>
      <TopBar label={'shoppingCart'} extra={t('checkout')} />
      <CheckoutElement />
    </>
  )
}

export default Page
