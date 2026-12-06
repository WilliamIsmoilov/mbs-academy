import stripe from '@/lib/stripe'

export const payment = async (price: number) => {
  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: price * 100,
      currency: 'usd',
      automatic_payment_methods: {
        enabled: true,
      },
    })

    return paymentIntent.client_secret
  } catch (err) {
    throw new Error('Could not proceed payment')
  }
}
