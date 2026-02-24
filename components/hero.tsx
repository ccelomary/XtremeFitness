'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function Hero() {
  return (
    <section className="section-shell pt-20" id="home">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-primary">Riyadh, Saudi Arabia</p>
          <h1 className="mb-4 text-4xl font-black leading-tight md:text-6xl">Build the Strongest Version of You.</h1>
          <p className="mb-8 max-w-lg text-white/80">
            Join Xtreme Fitness for elite coaching, modern training spaces, and a motivating community built to keep your results growing month after month.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact"><Button>Join Now</Button></Link>
            <Link href="/contact"><Button variant="outline">Book a Free Trial</Button></Link>
          </div>
        </motion.div>
        <motion.img
          src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=80"
          alt="Gym training"
          className="h-[420px] w-full rounded-2xl object-cover shadow-2xl shadow-primary/20"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        />
      </div>
    </section>
  );
}
