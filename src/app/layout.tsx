import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './studio.css';
const inter=localFont({src:'../fonts/inter-tight-latin-wght-normal.woff2',variable:'--font-inter',weight:'100 900',display:'swap'});
const serif=localFont({src:[{path:'../fonts/instrument-serif-latin-400-normal.woff2',weight:'400',style:'normal'},{path:'../fonts/instrument-serif-latin-400-italic.woff2',weight:'400',style:'italic'}],variable:'--font-serif',display:'swap'});
const mono=localFont({src:'../fonts/jetbrains-mono-latin-wght-normal.woff2',variable:'--font-mono',weight:'100 800',display:'swap'});
const site = process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL && 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL)
export const metadata: Metadata = { metadataBase: site ? new URL(site) : undefined, title: 'Abdul Razzak R — QA & Product', description: 'Quality engineering, product analysis and cross-functional delivery across SaaS and IoT.', openGraph:site ? {images:[{url:'/og.jpg',width:1200,height:630}]} : undefined };
export const viewport: Viewport = { themeColor: '#f4f2ee' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body className={`${inter.variable} ${serif.variable} ${mono.variable}`}>{children}</body></html> }
