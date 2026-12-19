import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import './globals.css';
export const metadata: Metadata = {
  metadataBase: new URL('https://kaungmyatsan.space'),
  alternates: { canonical: '/' },
  twitter: { card: 'summary_large_image' },
  title: 'Kaung Myat San — Senior Backend Engineer', description: 'Senior backend engineer based in Bangkok with 8+ years building reliable Laravel applications, APIs, payment platforms, and cloud infrastructure.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" data-theme="dark" suppressHydrationWarning><head><script type={typeof window === 'undefined' ? 'text/javascript' : 'text/plain'} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: `(function(){var t;try{t=localStorage.getItem('portfolio-theme')}catch(e){}document.documentElement.dataset.theme=t==='light'?'light':'dark'})()` }}/></head><body>{children}<Analytics/><SpeedInsights/></body></html>; }
