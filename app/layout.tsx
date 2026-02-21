import '@/styles/globals.css';
import { ReactNode } from 'react';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body>
        <main className="min-h-screen bg-zinc-950 text-zinc-100">{children}</main>
      </body>
    </html>
  );
}
