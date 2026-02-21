import Link from 'next/link';

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-3xl font-semibold">Dashboard</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <Link href="/companions/new" className="rounded-lg border border-zinc-800 p-5">Create Companion</Link>
        <Link href="/chat/default" className="rounded-lg border border-zinc-800 p-5">Chat</Link>
        <Link href="/profile" className="rounded-lg border border-zinc-800 p-5">Profile</Link>
      </div>
    </div>
  );
}
