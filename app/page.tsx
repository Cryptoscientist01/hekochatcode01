import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-5xl font-bold">Build meaningful AI companionship.</h1>
      <p className="mt-4 max-w-xl text-zinc-400">Create voice-enabled companions with memory, premium image generation, and secure billing.</p>
      <div className="mt-8 flex gap-3">
        <Link href="/dashboard" className="rounded-md bg-purple-600 px-5 py-3">Enter Dashboard</Link>
        <Link href="/pricing" className="rounded-md border border-zinc-700 px-5 py-3">Pricing</Link>
      </div>
    </div>
  );
}
