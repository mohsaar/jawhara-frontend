'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  type CartItem,
  type Order,
  type Product,
  type ShippingInfo,
  PROMO_CODES,
  SHIPPING_OPTIONS,
  getProduct,
} from '@/lib/mock-data';

type StoreContextValue = {
  cart: CartItem[];
  wishlist: number[];
  orders: Order[];
  promoCode: string | null;
  hydrated: boolean;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (productId: number, variationId: number, quantity?: number) => void;
  updateQuantity: (key: string, delta: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  applyPromo: (code: string) => boolean;
  removePromo: () => void;
  toggleWishlist: (productId: number) => void;
  isWishlisted: (productId: number) => boolean;
  cartCount: number;
  cartDetails: Array<{
    item: CartItem;
    product: Product;
    variation: import('@/lib/mock-data').ProductVariation;
  }>;
  subtotal: number;
  discount: number;
  discountRate: number;
  placeOrder: (
    shipping: ShippingInfo,
    shippingMethod: 'standard' | 'express',
    paymentMethod: 'cod' | 'card'
  ) => Order;
};

const StoreContext = createContext<StoreContextValue | null>(null);

function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Keep the storefront usable when browser storage is blocked or full.
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [promoCode, setPromoCode] = useState<string | null>(null);
  const [isCartOpen, setCartOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setCart(readStorage<CartItem[]>('jawhara-cart', []));
    setWishlist(readStorage<number[]>('jawhara-wishlist', []));
    setOrders(readStorage<Order[]>('jawhara-orders', []));
    setPromoCode(readStorage<string | null>('jawhara-promo', null));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) writeStorage('jawhara-cart', cart);
  }, [cart, hydrated]);
  useEffect(() => {
    if (hydrated) writeStorage('jawhara-wishlist', wishlist);
  }, [wishlist, hydrated]);
  useEffect(() => {
    if (hydrated) writeStorage('jawhara-orders', orders);
  }, [orders, hydrated]);
  useEffect(() => {
    if (hydrated) writeStorage('jawhara-promo', promoCode);
  }, [promoCode, hydrated]);

  const addToCart = useCallback(
    (productId: number, variationId: number, quantity = 1) => {
      setCart((prev) => {
        const key = `${productId}-${variationId}`;
        const product = getProduct(productId);
        const variation = product?.variations.find((v) => v.id === variationId);
        if (!product || !variation || variation.stock_quantity === 0) return prev;
        const existing = prev.find((i) => i.id === key);
        if (existing) {
          return prev.map((i) =>
            i.id === key
              ? {
                  ...i,
                  quantity: Math.min(i.quantity + quantity, variation.stock_quantity),
                }
              : i
          );
        }
        return [...prev, { id: key, product_id: productId, variation_id: variationId, quantity }];
      });
      setCartOpen(true);
    },
    []
  );

  const updateQuantity = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => {
          if (i.id !== key) return i;
          const variation = getProduct(i.product_id)?.variations.find(
            (v) => v.id === i.variation_id
          );
          const max = variation?.stock_quantity ?? 1;
          return { ...i, quantity: Math.min(Math.max(1, i.quantity + delta), max) };
        })
        .filter((i) => i.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((key: string) => {
    setCart((prev) => prev.filter((i) => i.id !== key));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setPromoCode(null);
  }, []);

  const applyPromo = useCallback((code: string) => {
    const normalized = code.trim().toUpperCase();
    if (PROMO_CODES[normalized]) {
      setPromoCode(normalized);
      return true;
    }
    return false;
  }, []);

  const removePromo = useCallback(() => setPromoCode(null), []);

  const toggleWishlist = useCallback((productId: number) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  }, []);

  const isWishlisted = useCallback(
    (productId: number) => wishlist.includes(productId),
    [wishlist]
  );

  const cartDetails = useMemo(
    () =>
      cart
        .map((item) => {
          const product = getProduct(item.product_id);
          const variation = product?.variations.find(
            (v) => v.id === item.variation_id
          );
          if (!product || !variation) return null;
          return { item, product, variation };
        })
        .filter(Boolean) as NonNullable<
        StoreContextValue['cartDetails'][number]
      >[],
    [cart]
  );

  const subtotal = useMemo(
    () =>
      cartDetails.reduce((sum, d) => sum + d.product.price * d.item.quantity, 0),
    [cartDetails]
  );

  const discountRate = promoCode ? (PROMO_CODES[promoCode] ?? 0) : 0;
  const discount = Math.round((subtotal * discountRate) / 100);
  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  const placeOrder = useCallback(
    (
      shipping: ShippingInfo,
      shippingMethod: 'standard' | 'express',
      paymentMethod: 'cod' | 'card'
    ): Order => {
      const shippingCost = SHIPPING_OPTIONS[shippingMethod].cost;
      const order: Order = {
        id: `JW-${Date.now().toString().slice(-8)}`,
        created_at: new Date().toISOString(),
        items: cartDetails.map((d) => ({
          product_id: d.product.id,
          title: d.product.title,
          image: d.product.images[0],
          size: d.variation.size,
          color_name: d.variation.color_name,
          quantity: d.item.quantity,
          unit_price: d.product.price,
        })),
        subtotal,
        discount,
        shipping_cost: shippingCost,
        total: subtotal - discount + shippingCost,
        shipping_method: shippingMethod,
        payment_method: paymentMethod,
        shipping,
        status: 'قيد المعالجة',
      };
      setOrders((prev) => [order, ...prev]);
      setCart([]);
      setPromoCode(null);
      return order;
    },
    [cartDetails, subtotal, discount]
  );

  const value: StoreContextValue = {
    cart,
    wishlist,
    orders,
    promoCode,
    hydrated,
    isCartOpen,
    openCart: () => setCartOpen(true),
    closeCart: () => setCartOpen(false),
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    applyPromo,
    removePromo,
    toggleWishlist,
    isWishlisted,
    cartCount,
    cartDetails,
    subtotal,
    discount,
    discountRate,
    placeOrder,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
