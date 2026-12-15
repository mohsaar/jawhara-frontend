'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { Command } from 'cmdk';
import { useStore } from '@/context/store-context';
import { formatPrice, products } from '@/lib/mock-data';

const navLinks = [
  { label: 'الرئيسية', href: '/' },
  { label: 'المتجر', href: '/shop' },
  { label: 'التصنيفات', href: '/shop' },
  { label: 'المفضلة', href: '/wishlist' },
  { label: 'طلباتي', href: '/orders' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const pathname = usePathname();
  const { cartCount, wishlist, openCart } = useStore();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (searchOpen) setTimeout(() => inputRef.current?.focus(), 60);
  }, [searchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const results =
    query.trim().length > 0
      ? products.filter(
          (p) =>
            p.title.includes(query.trim()) ||
            p.description.includes(query.trim())
        )
      : [];

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-out ${
          scrolled
            ? 'glass border-b border-border/70 py-2.5 shadow-warm'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <span
              className={`flex h-10 w-10 items-center justify-center rounded-full border font-cairo text-lg font-bold transition-colors duration-200 ${
                scrolled
                  ? 'border-champagne/60 bg-champagne/10 text-champagne-dark'
                  : 'border-champagne/70 bg-white/10 text-white'
              }`}
            >
              ج
            </span>
            <span className="flex flex-col leading-tight">
              <span
                className={`font-cairo text-lg font-bold transition-colors duration-200 ${
                  scrolled ? 'text-charcoal' : 'text-white'
                }`}
              >
                الجوهرة
              </span>
              <span
                className={`text-[10px] uppercase tracking-[0.3em] transition-colors duration-200 ${
                  scrolled ? 'text-champagne-dark' : 'text-champagne-light'
                }`}
              >
                Jawhara
              </span>
            </span>
          </Link>

          {/* Desktop links with layoutId indicator */}
          <nav className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`relative py-1 text-sm font-medium transition-colors duration-150 ${
                    scrolled
                      ? active
                        ? 'text-champagne-dark'
                        : 'text-charcoal/80 hover:text-champagne-dark'
                      : active
                        ? 'text-champagne-light'
                        : 'text-white/85 hover:text-white'
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-champagne"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-1.5 sm:gap-3">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="بحث"
              className={`rounded-full p-2.5 transition-colors ${
                scrolled
                  ? 'text-charcoal hover:bg-secondary'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              <Search className="h-5 w-5" />
            </button>
            <Link
              href="/wishlist"
              aria-label="المفضلة"
              className={`relative rounded-full p-2.5 transition-colors ${
                scrolled
                  ? 'text-charcoal hover:bg-secondary'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              <Heart className="h-5 w-5" />
              {wishlist.length > 0 && (
                <span className="absolute -left-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-champagne px-1 text-[10px] font-bold text-white">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <button
              onClick={openCart}
              aria-label="سلة التسوق"
              className={`relative rounded-full p-2.5 transition-colors ${
                scrolled
                  ? 'text-charcoal hover:bg-secondary'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              <ShoppingBag className="h-5 w-5" />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    key="badge"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -left-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-champagne px-1 text-[10px] font-bold text-white"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            <Link
              href="/login"
              aria-label="حسابي"
              className={`hidden rounded-full p-2.5 transition-colors sm:block ${
                scrolled
                  ? 'text-charcoal hover:bg-secondary'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              <User className="h-5 w-5" />
            </Link>
            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="القائمة"
              className={`rounded-full p-2.5 transition-colors lg:hidden ${
                scrolled ? 'text-charcoal' : 'text-white'
              }`}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="glass overflow-hidden border-b border-border/60 lg:hidden"
            >
              <ul className="space-y-1 px-5 py-4">
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                        isActive(link.href)
                          ? 'bg-champagne/10 text-champagne-dark'
                          : 'text-charcoal/80 hover:bg-secondary'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/login"
                    className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-charcoal/80 hover:bg-secondary"
                  >
                    <User className="h-4 w-4" /> تسجيل الدخول / حسابي
                  </Link>
                </li>
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Search modal */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-start justify-center bg-charcoal/50 px-4 pt-24 backdrop-blur-sm"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.98 }}
              transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-xl overflow-hidden rounded-2xl bg-card shadow-warm-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <Command shouldFilter={false} className="font-tajawal">
                <div className="flex items-center gap-3 border-b border-border px-4">
                  <Search className="h-4 w-4 text-muted-foreground" />
                  <Command.Input
                    ref={inputRef}
                    value={query}
                    onValueChange={setQuery}
                    placeholder="ابحثي عن عباية، فستان سهرة، قفطان..."
                    className="h-14 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                  />
                  <button
                    onClick={() => setSearchOpen(false)}
                    className="rounded-full p-1.5 text-muted-foreground hover:bg-secondary"
                    aria-label="إغلاق"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <Command.List className="max-h-80 overflow-y-auto p-2">
                  <Command.Empty className="px-4 py-8 text-center text-sm text-muted-foreground">
                    {query.trim()
                      ? 'لا توجد نتائج مطابقة لبحثك'
                      : 'ابدئي بكتابة اسم المنتج'}
                  </Command.Empty>
                  {results.map((p) => (
                    <Link
                      key={p.id}
                      href={`/products/${p.id}`}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-secondary"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p.images[0]}
                        alt={p.title}
                        className="h-12 w-10 rounded-lg object-cover"
                      />
                      <span className="flex-1">
                        <span className="block text-sm font-medium text-charcoal">
                          {p.title}
                        </span>
                        <span className="block text-xs text-muted-foreground">
                          {formatPrice(p.price)}
                        </span>
                      </span>
                    </Link>
                  ))}
                </Command.List>
              </Command>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
