import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'CourtsFinders - Find Sports Courts Near You',
  description: 'Discover tennis, pickleball, basketball, volleyball, and handball courts in your area. Search by location, surface type, and availability.',
  keywords: 'sports courts, tennis courts, pickleball courts, basketball courts, volleyball courts, handball courts, court finder, sports facilities',
  openGraph: {
    title: 'CourtsFinders - Find Sports Courts Near You',
    description: 'Discover tennis, pickleball, basketball, volleyball, and handball courts in your area.',
    url: 'https://courtsfinders.com',
    siteName: 'CourtsFinders',
    images: [
      {
        url: 'https://courtsfinders.com/og-image.jpg',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CourtsFinders - Find Sports Courts Near You',
    description: 'Discover tennis, pickleball, basketball, volleyball, and handball courts in your area.',
    images: ['https://courtsfinders.com/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'google-site-verification-code',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-background">
          <header className="border-b">
            <div className="container mx-auto px-4 py-4">
              <nav className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-primary">CourtsFinders</h1>
                <div className="flex items-center gap-4">
                  <a href="/about" className="text-sm hover:text-primary">About</a>
                  <a href="/contact" className="text-sm hover:text-primary">Contact</a>
                </div>
              </nav>
            </div>
          </header>
          <main>{children}</main>
          <footer className="border-t mt-auto">
            <div className="container mx-auto px-4 py-8">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                  <h3 className="font-semibold mb-3">CourtsFinders</h3>
                  <p className="text-sm text-muted-foreground">
                    Find the perfect sports court near you.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">Sports</h4>
                  <ul className="space-y-2 text-sm">
                    <li><a href="/tennis" className="hover:text-primary">Tennis</a></li>
                    <li><a href="/pickleball" className="hover:text-primary">Pickleball</a></li>
                    <li><a href="/basketball" className="hover:text-primary">Basketball</a></li>
                    <li><a href="/volleyball" className="hover:text-primary">Volleyball</a></li>
                    <li><a href="/handball" className="hover:text-primary">Handball</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">Company</h4>
                  <ul className="space-y-2 text-sm">
                    <li><a href="/about" className="hover:text-primary">About Us</a></li>
                    <li><a href="/contact" className="hover:text-primary">Contact</a></li>
                    <li><a href="/privacy" className="hover:text-primary">Privacy Policy</a></li>
                    <li><a href="/terms" className="hover:text-primary">Terms of Service</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">Connect</h4>
                  <ul className="space-y-2 text-sm">
                    <li><a href="#" className="hover:text-primary">Facebook</a></li>
                    <li><a href="#" className="hover:text-primary">Twitter</a></li>
                    <li><a href="#" className="hover:text-primary">Instagram</a></li>
                  </ul>
                </div>
              </div>
              <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
                © 2024 CourtsFinders. All rights reserved.
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}