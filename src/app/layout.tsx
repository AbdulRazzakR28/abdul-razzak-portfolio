import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './studio.css';
const manrope=localFont({src:'../fonts/manrope.woff2',variable:'--font-manrope',weight:'200 800',display:'swap'});
const site = process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL && 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL)
export const metadata: Metadata = { metadataBase: site ? new URL(site) : undefined, title: 'Abdul Razzak R — QA & Product', description: 'Quality engineering, product analysis and cross-functional delivery across SaaS and IoT.', openGraph:site ? {images:[{url:'/og.jpg',width:1200,height:630}]} : undefined };
export const viewport: Viewport = { themeColor: '#f4f2ee' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body className={manrope.variable}>{children}</body></html> }
