import { Activity, Dumbbell, Flame, HeartPulse } from 'lucide-react';
import { Hero } from '@/components/hero';
import { PricingCard } from '@/components/pricing-card';
import { SectionReveal } from '@/components/section-reveal';
import { ServiceCard } from '@/components/service-card';
import { TestimonialCard } from '@/components/testimonial-card';

export default function HomeContent() {
  return (
    <main>
      <Hero />

      <section id="about" className="section-shell">
        <SectionReveal>
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">About Xtreme Fitness</h2>
          <p className="max-w-3xl text-white/80">
            We help busy professionals and athletes in Riyadh become stronger, healthier, and more confident through structured coaching, cutting-edge equipment, and a community that keeps you accountable.
          </p>
        </SectionReveal>
      </section>

      <section id="services" className="section-shell pt-0">
        <SectionReveal>
          <h2 className="mb-8 text-3xl font-bold md:text-4xl">Services & Programs</h2>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            <ServiceCard title="Strength Training" text="Expert-guided programs for muscle gain and athletic performance." icon={<Dumbbell />} />
            <ServiceCard title="Fat Loss" text="High-energy conditioning with meal guidance for sustainable fat loss." icon={<Flame />} />
            <ServiceCard title="Functional Fitness" text="Mobility and movement training for better everyday performance." icon={<Activity />} />
            <ServiceCard title="Personal Coaching" text="1-on-1 sessions tailored to your body, schedule, and goals." icon={<HeartPulse />} />
          </div>
        </SectionReveal>
      </section>

      <section id="testimonials" className="section-shell pt-0">
        <SectionReveal>
          <h2 className="mb-8 text-3xl font-bold md:text-4xl">What Members Say</h2>
          <div className="grid gap-5 md:grid-cols-3">
            <TestimonialCard quote="I lost 12kg in 4 months and gained confidence I never had before." name="Fahad A." />
            <TestimonialCard quote="The trainers are attentive and the classes are seriously motivating." name="Reem S." />
            <TestimonialCard quote="Best gym atmosphere in Riyadh—professional and energetic every day." name="Khalid M." />
          </div>
        </SectionReveal>
      </section>

      <section id="pricing" className="section-shell pt-0">
        <SectionReveal>
          <h2 className="mb-8 text-3xl font-bold md:text-4xl">Membership Plans</h2>
          <div className="grid gap-5 md:grid-cols-3">
            <PricingCard name="Basic" price="SAR 199/mo" features={["Gym access", "Locker room", "Basic assessment"]} />
            <PricingCard name="Plus" price="SAR 349/mo" features={["All Basic features", "Unlimited group classes", "Monthly check-in"]} highlighted />
            <PricingCard name="Elite" price="SAR 599/mo" features={["All Plus features", "4 PT sessions/month", "Nutrition guidance"]} />
          </div>
        </SectionReveal>
      </section>
    </main>
  );
}
