import { AcrClient } from './acr-client';
import Script from 'next/script';
import './globals.css';
import './v3.css';
import type { Metadata } from 'next';

import './studio.css';
import './owner-article.css';
import "./site-chrome-fixes.css";

export const metadata: Metadata = {
  metadataBase: new URL('https://offshoreadvantages.com'),
  title: { default: 'Offshore Advantages | Plan a Philippines staffing role', template: '%s | Offshore Advantages' },
  description: 'Independent guidance for planning Philippines staffing roles, handoffs, access, and quality review with Filipino talent.',
  icons: { icon: '/logo.svg', shortcut: '/logo.svg', apple: '/logo.svg' },
  openGraph: { siteName: 'Offshore Advantages', images: [{ url: '/logo.svg', alt: 'Offshore Advantages logo' }] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}<AcrClient/><Script id="acr-tracker-config" strategy="beforeInteractive">{`window.ACR_TRACKER_CONFIG={siteId:'offshore-advantages',endpoint:'/ingest/track',debug:false,funnelSteps:[{path:'/contact-us',step:1,label:'Form Page',event:'funnel_form_page'},{path:'/contact',step:1,label:'Form Page',event:'funnel_form_page'},{path:'/thank-you',step:2,label:'Form Submitted',event:'funnel_form_submitted'},{path:'/thanks-whats-next',step:3,label:'Booking Confirmed',event:'funnel_booking_confirmed'}]};`}</Script><Script src="https://acrtracking.stealthagents.us/v1/tracker.js" strategy="afterInteractive"/>
  <Script
    id="databull-analytics"
    src="https://databull.stealthagents.us/js/script.js"
    data-website-id="dc_0jfte9acp61gra"
    data-domain="offshoreadvantages.com"
    strategy="afterInteractive"
  /></body></html>;
}
