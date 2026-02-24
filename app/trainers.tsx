import Image from 'next/image';

const trainers = [
  {
    name: 'Coach Ahmed Al-Harbi',
    role: 'Strength & Performance',
    bio: '9+ years coaching members to build strength and improve form safely.',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Coach Lina Kareem',
    role: 'Fat Loss & Functional Training',
    bio: 'Known for high-energy sessions and practical transformation plans.',
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Coach Omar Nasser',
    role: 'Conditioning Specialist',
    bio: 'Leads performance classes focused on endurance and discipline.',
    image: 'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=800&q=80'
  }
];

export default function TrainersContent() {
  return (
    <main className="section-shell">
      <h1 className="mb-8 text-4xl font-black">Meet Our Trainers</h1>
      <div className="grid gap-6 md:grid-cols-3">
        {trainers.map((trainer) => (
          <article key={trainer.name} className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
            <Image src={trainer.image} alt={trainer.name} width={600} height={420} className="h-64 w-full object-cover" />
            <div className="p-5">
              <h2 className="text-xl font-bold">{trainer.name}</h2>
              <p className="mb-2 text-sm text-primary">{trainer.role}</p>
              <p className="text-sm text-white/80">{trainer.bio}</p>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
