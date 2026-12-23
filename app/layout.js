import './globals.css';
export const metadata = { title: 'GROKROUTER — AI Compute Router', description: 'Route every AI task to the optimal model by cost, latency, privacy, and energy.' };
export default function RootLayout({ children }) {
  return <html lang="en"><body className="bg-route-deep text-white antialiased font-sans">{children}</body></html>;
}
