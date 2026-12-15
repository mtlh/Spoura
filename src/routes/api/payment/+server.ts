import { json } from '@sveltejs/kit';
import Stripe from 'stripe';

export async function POST() {
	const stripe = new Stripe(
		(process.env.STRIPE_SECRET_KEY ?? process.env.SECRET_STRIPE_KEY) as string
	);
	const paymentIntent = await stripe.paymentIntents.create({
		amount: 2000,
		currency: 'usd',
		automatic_payment_methods: { enabled: true }
	});

	return json({
		clientSecret: paymentIntent.client_secret
	});
}
