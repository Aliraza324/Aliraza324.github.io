import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Editorial Desk & Press Inquiries',
  description:
    'Get in touch with Readora’s editorial board, submit research tips, corrections, feedback, or press inquiries.',
  alternates: {
    canonical: 'https://readora.me/contact',
  },
  openGraph: {
    type: 'website',
    title: 'Contact Readora Editorial Desk | Readora',
    description:
      'Get in touch with Readora’s editorial board, submit research tips, corrections, feedback, or press inquiries.',
    url: 'https://readora.me/contact',
    siteName: 'Readora',
    images: [{ url: 'https://readora.me/images/og-default.jpg', width: 1200, height: 630, alt: 'Contact Readora' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Readora Editorial Desk | Readora',
    description:
      'Get in touch with Readora’s editorial board, submit research tips, corrections, feedback, or press inquiries.',
    images: ['https://readora.me/images/og-default.jpg'],
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

