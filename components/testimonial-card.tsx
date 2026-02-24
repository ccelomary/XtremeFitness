type TestimonialCardProps = { quote: string; name: string };

export function TestimonialCard({ quote, name }: TestimonialCardProps) {
  return (
    <article className="rounded-2xl border border-white/10 bg-black/40 p-6">
      <p className="mb-4 text-white/80">“{quote}”</p>
      <p className="text-sm font-semibold text-primary">— {name}</p>
    </article>
  );
}
