import './globals.css';
import type { Metadata } from 'next';
import { Cairo, Tajawal } from 'next/font/google';
import { MotionConfig } from 'framer-motion';
import { StoreProvider } from '@/context/store-context';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import CartDrawer from '@/components/cart-drawer';

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  variable: '--font-cairo',
  display: 'swap',
});

const tajawal = Tajawal({
  subsets: ['arabic', 'latin'],
  weight: ['300', '400', '500', '700', '800'],
  variable: '--font-tajawal',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'الجوهرة | Jawhara — أزياء ومجوهرات وعناية',
  description:
    'الجوهرة — أزياء نسائية وأطفال، مجوهرات وإكسسوارات، منتجات عناية بالجسم وعطور وعناية شخصية بلمسة راقية',
  openGraph: {
    title: 'الجوهرة | Jawhara',
    description: 'أزياء نسائية وأطفال، مجوهرات وعناية شخصية من الجوهرة',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={`bg-background ${cairo.variable} ${tajawal.variable}`}>
      <body className="font-tajawal antialiased">
        <StoreProvider>
          <MotionConfig reducedMotion="user">
            <div className="flex min-h-screen flex-col">
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
            <CartDrawer />
          </MotionConfig>
        </StoreProvider>
      </body>
    </html>
  );
}
