import { BookingForm } from '@/components/booking-form';

export default function ContactContent() {
  return (
    <main className="section-shell">
      <h1 className="mb-8 text-4xl font-black">Contact Xtreme Fitness</h1>
      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4">
          <p className="text-white/80">Location: Riyadh, Saudi Arabia</p>
          <p className="text-white/80">Phone: +966 XX XXX XXXX</p>
          <p className="text-white/80">Email: info@xtremefitness.sa</p>
          <iframe
            title="Xtreme Fitness Riyadh Map"
            src="https://maps.google.com/maps?q=riyadh&t=&z=13&ie=UTF8&iwloc=&output=embed"
            className="h-72 w-full rounded-2xl border border-white/10"
            loading="lazy"
          />
        </div>
        <BookingForm />
      </div>
    </main>
  );
}
