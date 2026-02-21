'use client';
import { useState } from 'react';

export default function NewCompanionPage() {
  const [state, setState] = useState({ name: '', voice: 'alloy', tone: 'romantic', backstory: '', systemPrompt: '' });
  return (
    <div className="mx-auto max-w-3xl px-6 py-10 space-y-4">
      <h1 className="text-2xl font-semibold">Create AI Companion</h1>
      {Object.entries(state).map(([key, value]) => (
        <input
          key={key}
          className="w-full rounded-md bg-zinc-900 p-3"
          placeholder={key}
          value={value}
          onChange={(e) => setState((s) => ({ ...s, [key]: e.target.value }))}
        />
      ))}
      <button className="rounded-md bg-purple-600 px-4 py-2">Save Companion</button>
    </div>
  );
}
