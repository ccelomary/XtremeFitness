import Link from 'next/link';
import { Button } from '@/components/ui/button';

type PricingCardProps = {
  name: string;
  price: string;
  features: string[];
  highlighted?: boolean;
};

export function PricingCard({ name, price, features, highlighted }: PricingCardProps) {
  return (
    <article className={`rounded-2xl border p-6 ${highlighted ? 'border-primary bg-primary/10' : 'border-white/10 bg-white/5'}`}>
      <h3 className="text-2xl font-semibold">{name}</h3>
      <p className="my-4 text-3xl font-black">{price}</p>
      <ul className="mb-6 space-y-2 text-sm text-white/80">
        {features.map((feature) => (
          <li key={feature}>• {feature}</li>
        ))}
      </ul>
      <Link href="/contact">
        <Button variant={highlighted ? 'default' : 'outline'} className="w-full">Join Now</Button>
      </Link>
    </article>
  );
}
