import './globals.css';
import type { Metadata } from 'next';
import { Cairo, Tajawal } from 'next/font/google';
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
  title: 'الجوهرة | Jawhara — أزياء وطرح ومجوهرات وعناية',
  description:
    'الجوهرة — أزياء وطرح ومنتجات أطفال، مجوهرات وإكسسوارات، وعناية وعطور مختارة بعناية.',
  openGraph: {
    title: 'الجوهرة | Jawhara',
    description: 'دار أزياء راقية بلمسة عصرية',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${tajawal.variable} bg-background`}>
      <body className="font-tajawal antialiased">
        <StoreProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1 pb-20 md:pb-0">{children}</main>
            <Footer />
          </div>
          <CartDrawer />
        </StoreProvider>
      </body>
    </html>
  );
}
