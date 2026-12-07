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
    throw new Error('Could not proceed payment:', { cause: err })
  }
}

export const retrievePayment = async (pi: string) => {
  try {
    return await stripe.paymentIntents.retrieve(pi, {
      expand: ['payment_method'],
    })
  } catch (err) {
    throw new Error('Failure payment retrieve', { cause: err })
  }
}
