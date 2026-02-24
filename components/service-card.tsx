import { ReactNode } from 'react';

type ServiceCardProps = { title: string; text: string; icon: ReactNode };

export function ServiceCard({ title, text, icon }: ServiceCardProps) {
  return (
    <article className="group rounded-2xl border border-white/10 bg-white/5 p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:bg-white/10">
      <div className="mb-4 inline-flex rounded-xl bg-primary/15 p-3 text-primary">{icon}</div>
      <h3 className="mb-2 text-xl font-semibold">{title}</h3>
      <p className="text-sm text-white/70">{text}</p>
    </article>
  );
}
