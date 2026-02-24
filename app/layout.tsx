import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/navbar';

export const metadata: Metadata = {
  title: 'Xtreme Fitness | Riyadh Gym Memberships & Coaching',
  description: 'Join Xtreme Fitness in Riyadh for premium coaching, classes, personal training, and transformation programs.',
  openGraph: {
    title: 'Xtreme Fitness | Riyadh Gym Memberships & Coaching',
    description: 'Join Xtreme Fitness in Riyadh for premium coaching, classes, personal training, and transformation programs.',
    url: 'https://xtremefitness.vercel.app',
    siteName: 'Xtreme Fitness',
    type: 'website'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
