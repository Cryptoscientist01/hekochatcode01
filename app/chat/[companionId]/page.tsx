'use client';
import { useState } from 'react';

export default function ChatPage({ params }: { params: { companionId: string } }) {
  const [messages, setMessages] = useState<{ role: string; content: string }[]>([]);
  const [input, setInput] = useState('');

  async function sendMessage() {
    const userMessage = { role: 'user', content: input };
    setMessages((m) => [...m, userMessage]);
    setInput('');

    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ companionId: params.companionId, content: userMessage.content })
    });
    const data = await res.json();
    setMessages((m) => [...m, { role: 'assistant', content: data.reply }]);
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="text-2xl font-semibold">Realtime Chat</h1>
      <div className="mt-4 h-[60vh] overflow-y-auto rounded border border-zinc-800 p-3">
        {messages.map((m, i) => <p key={i} className="mb-2"><b>{m.role}:</b> {m.content}</p>)}
      </div>
      <div className="mt-4 flex gap-2">
        <input className="flex-1 rounded bg-zinc-900 p-2" value={input} onChange={(e) => setInput(e.target.value)} />
        <button className="rounded bg-purple-600 px-4" onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}
