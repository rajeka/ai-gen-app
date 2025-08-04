'use server';
import { Stripe } from './../node_modules/@stripe/stripe-js/dist/stripe-js/stripe.d';
import Transaction from '@/models/transaction';
import db from '@/utils/db';
import { currentUser } from '@clerk/nextjs/server';
import stripe from '@/utils/stripe';

interface CheckoutSessionResponse {
  url?: string;
  error?: string;
}

const baseUrl = process.env.NEXT_PUBLIC_URL;
const urlDashboard = `${baseUrl}/dashboard`;
const getCustomerEmail = async (): Promise<{
  customerEmail: string;
  error?: string;
}> => {
  const user = await currentUser();
  const customerEmail = user?.emailAddresses[0]?.emailAddress;
  if (!customerEmail) {
    return { customerEmail: '', error: 'User not found' };
  }
  return { customerEmail };
};

export async function createCheckoutSession(): Promise<CheckoutSessionResponse> {
  const user = await currentUser();
  const customerEmail = user?.emailAddresses[0]?.emailAddress;
  if (!customerEmail) {
    return { error: 'User not found' };
  }
  try {
    await db();
    //find the stripe customer id from db
    const existingTransaction = await Transaction.findOne({ customerEmail });
    if (existingTransaction) {
      // retrive the customer subscription from stripe
      const subscriptions = await stripe.subscriptions.list({
        customer: existingTransaction.customerId,
        status: 'all',
        limit: 1,
      });
      // check if any subscription is active
      const currentSubscription = subscriptions.data.find(
        (sub) => sub.status === 'active'
      );
      if (currentSubscription) {
        return { error: 'You are already have an active subscription' };
      }
    }
    //create a new checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price: process.env.STRIPE_MONTHLY_PRICE_ID,
          quantity: 1,
        },
      ],
      mode: 'subscription',
      customer_email: customerEmail,
      success_url: `${process.env.NEXT_PUBLIC_URL}/dashboard`,
      cancel_url: process.env.NEXT_PUBLIC_URL,
    });
    return { url: session.url ?? undefined };
  } catch (err) {
    console.error(err);
    return { error: 'Error creating stripe checkout session' };
  }
}

export async function checkUserSubscription() {
  // get the current user
  const user = await currentUser();
  const customerEmail = user?.emailAddresses[0].emailAddress;

  try {
    const transaction = await Transaction.findOne({
      customerEmail,
      status: 'complete',
    });
    if (transaction && transaction.subscriptionId) {
      // get it from stripe
      const subscription = await stripe.subscriptions.retrieve(
        transaction.subscriptionId
      );
      if (subscription.status === 'active') {
        return { ok: true };
      } else {
        return { ok: false };
      }
    }
  } catch (err) {
    console.error(err);
    return { message: 'Error checking subscription', ok: false };
  }
}

export async function createCustomerPortalSession() {
  await db();
  //const user = await currentUser();
  const { customerEmail } = await getCustomerEmail();
  console.log('email: ' + customerEmail);
  try {
    const transaction = await Transaction.findOne({
      customerEmail,
    });
    //const returnUrl = `${process.env.NEXT_PUBLIC_URL}/dashboard`;
    const portalSession = await stripe.billingPortal.sessions.create({
      customer: transaction.customerId,
      return_url: `${process.env.NEXT_PUBLIC_URL}/dashboard`, //urlDashboard,
    });
    return portalSession.url ?? urlDashboard; // instructor used portalSession.url
  } catch (err) {
    console.error(err);
    return null;
  }
}
