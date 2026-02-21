export default function PricingPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-3xl font-semibold">Pricing</h1>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-zinc-800 p-6">
          <h2 className="text-xl">Free</h2>
          <p className="mt-2 text-zinc-400">20 messages/day, no voice, no images.</p>
        </div>
        <div className="rounded-xl border border-purple-700 bg-purple-950/30 p-6">
          <h2 className="text-xl">Premium</h2>
          <p className="mt-2 text-zinc-300">Unlimited chat, voice + image generation, priority responses.</p>
        </div>
      </div>
    </div>
  );
}
