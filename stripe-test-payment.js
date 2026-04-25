const Stripe = require('stripe');

const secretKey = process.env.STRIPE_SECRET_KEY;
if (!secretKey) {
  console.error('Error: STRIPE_SECRET_KEY environment variable is not set.');
  process.exit(1);
}

const stripe = new Stripe(secretKey);

async function createTestPayment() {
  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: 100,
      currency: 'usd',
      payment_method: 'pm_card_visa',
      confirm: true,
      automatic_payment_methods: {
        enabled: true,
        allow_redirects: 'never',
      },
    });

    console.log('Payment successful!');
    console.log('PaymentIntent ID:', paymentIntent.id);
    console.log('Status:', paymentIntent.status);
    console.log('Amount:', paymentIntent.amount / 100, paymentIntent.currency.toUpperCase());
  } catch (error) {
    console.error('Payment failed:', error.message);
    process.exit(1);
  }
}

createTestPayment();
