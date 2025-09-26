import React from 'react';
import { Link } from 'react-router-dom';

export default function OrderConfirmation(){
  return (
    <div className="card max-w-lg mx-auto text-center">
      <h1 className="text-2xl font-semibold">Thank you — order received!</h1>
      <p className="mt-2">Your payment was successful. Check your email for confirmation.</p>
      <Link to="/" className="btn mt-4 inline-block">Continue shopping</Link>
    </div>
  );
}