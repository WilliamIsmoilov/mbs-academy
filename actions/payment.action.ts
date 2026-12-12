'use server'

import stripe from '@/lib/stripe'
import { attachPayment, getCustomer } from './customer.action'
import { generateNumericId } from '@/lib/utils'
import { connectToDatabase } from '@/lib/mongoose'
import { error } from 'console'

export const payment = async (
  price: number,
  clerkId: string,
  paymentMethod: string,
) => {
  try {
    await connectToDatabase()
    const customer = await getCustomer(clerkId)
    await attachPayment(paymentMethod, customer.id)

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(price * 100),
      currency: 'usd',
      customer: customer.id,
      payment_method: paymentMethod,
      metadata: { orderId: generateNumericId() },
    })

    return paymentIntent.client_secret
  } catch (err) {
    const result = err as Error
    throw new Error(result.message)
  }
}

export const retrievePayment = async (pi: string) => {
  try {
    return await stripe.paymentIntents.retrieve(pi, {
      expand: ['payment_method'],
    })
  } catch (err) {
    const result = err as Error
    throw new Error(result.message)
  }
}

export const applyCoupon = async (code: string) => {
  try {
    const coupon = await stripe.coupons.retrieve(code)
    return JSON.parse(JSON.stringify(coupon))
  } catch (err) {
    const result = err as Error
    throw new Error(result.message)
  }
}
