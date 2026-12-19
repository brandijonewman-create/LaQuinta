'use client';

// Stripe.js loader shared by the Collaborator and realtor join forms.
export const STRIPE_PK = 'pk_live_51UUUbWD4xD3FuQP5kD4y4KSWOhDq5dQWgkwfmzNFy7s8fAn8mZbe69wXTTYJzqhS49jkExeQ7B46uficR3wqu9h300OpbkcoKA';

export function loadStripe() {
  if (typeof window === 'undefined') return Promise.reject(new Error('no window'));
  if (window.Stripe) return Promise.resolve(window.Stripe(STRIPE_PK));
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://js.stripe.com/v3/';
    s.onload = () => resolve(window.Stripe(STRIPE_PK));
    s.onerror = () => reject(new Error('Stripe did not load'));
    document.head.appendChild(s);
  });
}

