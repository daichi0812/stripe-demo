import { NextResponse } from 'next/server';
import { headers } from 'next/headers';

import { stripe } from '@/lib/stripe';

export async function POST(request: Request) {
    try {
        const headersList = headers();
        const origin = (await headersList).get('origin');

        const body = await request.json();
        const { customer_id, price_id } = body ?? {};

        if (!customer_id || !price_id) {
            return NextResponse.json(
                { error: 'Missing required fields: customer_id, price_id' },
                { status: 400 }
            );
        }

        const customer = await stripe.customers.retrieve(customer_id);

        if (!('id' in customer)) {
            return NextResponse.json(
                { error: 'Customer not found' },
                { status: 404 }
            );
        }

        // Create Checkout Sessions from body params.
        const session = await stripe.checkout.sessions.create({
            line_items: [
                {
                    price: price_id,
                    quantity: 1,
                },
            ],
            mode: 'payment',
            // customer: customer.id,
            payment_method_types: ['card'],

            // Adjust URLs to your app origin if needed
            success_url: 'http://localhost:3001',
            cancel_url: 'http://localhost:3001',
        });

        return NextResponse.json({ checkout_url: session.url }, { status: 200 });
    } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Unknown error';
        return NextResponse.json({ error: message }, { status: 500 });
    }
}
