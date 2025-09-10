"use client";

import React from 'react';

export default function Home() {
  const handleCheckout = async () => {
    try {
      // Replace with your real IDs
      const payload = {
        customer_id: 'cus_T1opASgfvAsa5M',
        price_id: 'price_1S5l7yD6sMoCynwmjUANkqfc',
      };

      const res = await fetch('/api/checkout_sessions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Checkout failed');

      if (data.checkout_url) {
        window.location.href = data.checkout_url;
      }
    } catch (e) {
      console.error(e);
      alert('Failed to start checkout');
    }
  };

  return (
    <main style={{ padding: 24 }}>
      <h1>Stripe Checkout Demo</h1>
      <button
        onClick={handleCheckout}
        style={{
          marginTop: 12,
          padding: '12px 24px',
          fontSize: 16,
          cursor: 'pointer',
          borderRadius: 4,
          border: 'none',
          backgroundColor: '#6772e5',
          color: 'white',
        }}
      >
        Start Checkout
      </button>
    </main>
  );
}
