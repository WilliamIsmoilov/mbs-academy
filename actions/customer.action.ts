'use server'

import User from '@/database/user.model'
import { connectToDatabase } from '@/lib/mongoose'
import stripe from '@/lib/stripe'
import { revalidatePath } from 'next/cache'

export const createCustomer = async (userId: string) => {
  try {
    await connectToDatabase()
    const user = await User.findById(userId).select('email, fullName')
    const { email, fullName } = user

    const customer = await stripe.customers.create({
      email,
      name: fullName,
      metadata: { userId: userId.toString() },
    })

    await User.findByIdAndUpdate(userId, { customerId: customer.id })
    return customer
  } catch (err) {
    const result = err as Error
    throw new Error(result.message)
  }
}

export const getCustomer = async (clerkId: string) => {
  try {
    await connectToDatabase()
    const user = await User.findOne({ clerkId }).select('customerId')
    const { _id, customerId } = user

    if (!customerId) return createCustomer(_id)

    const res = await stripe.customers.retrieve(customerId)
    return JSON.parse(JSON.stringify(res))
  } catch (err) {
    const result = err as Error
    throw new Error(result.message)
  }
}

export const attachPayment = async (
  paymentMethod: string,
  customer: string,
  path?: string,
) => {
  try {
    if (path) revalidatePath(path)
    const res = await stripe.paymentMethods.attach(paymentMethod, { customer })
    return JSON.parse(JSON.stringify(res))
  } catch (err) {
    const result = err as Error
    throw new Error(result.message)
  }
}

export const detachPayment = async (paymentMethod: string, path: string) => {
  try {
    await stripe.paymentMethods.detach(paymentMethod)
    revalidatePath(path)
  } catch (err) {
    const result = err as Error
    throw new Error(result.message)
  }
}

export const getCustomerCards = async (clerkId: string) => {
  try {
    await connectToDatabase()
    const customer = await getCustomer(clerkId)
    const paymentMethods = await stripe.paymentMethods.list({
      customer: customer.id,
      type: 'card',
      limit: 10,
    })

    return paymentMethods.data
  } catch (err) {
    const result = err as Error
    throw new Error(result.message)
  }
}

export const getPaymentIntent = async (clerkId: string) => {
  try {
    const customer = await getCustomer(clerkId)

    const payments = await stripe.paymentIntents.list({
      customer: customer.id,
      limit: 100,
      expand: ['data.payment_method'],
    })
    return payments.data
  } catch (err) {
    const result = err as Error
    throw new Error(result.message)
  }
}
