'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';

const bookingSchema = z.object({
  name: z.string().min(2, 'Please enter your full name.'),
  email: z.string().email('Please enter a valid email.'),
  goal: z.string().min(2, 'Please describe your fitness goal.')
});

type BookingValues = z.infer<typeof bookingSchema>;

export function BookingForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<BookingValues>({ resolver: zodResolver(bookingSchema) });

  const onSubmit = () => setSubmitted(true);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-6">
      <h3 className="text-2xl font-bold">Book a Free Trial</h3>
      <div>
        <input {...register('name')} placeholder="Full Name" className="w-full rounded-lg border border-white/20 bg-black/40 px-4 py-2" />
        {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>}
      </div>
      <div>
        <input {...register('email')} placeholder="Email Address" className="w-full rounded-lg border border-white/20 bg-black/40 px-4 py-2" />
        {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
      </div>
      <div>
        <textarea {...register('goal')} placeholder="Your Fitness Goal" rows={4} className="w-full rounded-lg border border-white/20 bg-black/40 px-4 py-2" />
        {errors.goal && <p className="mt-1 text-xs text-red-400">{errors.goal.message}</p>}
      </div>
      <Button type="submit" className="w-full">Submit Request</Button>
      {submitted && <p className="text-sm text-primary">Thanks! Our team will contact you shortly.</p>}
    </form>
  );
}
