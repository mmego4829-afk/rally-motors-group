"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  BookingRecord,
  CartItem,
  DeliveryMethod,
  Language,
  PaymentMethod,
  StoreOrder,
  Theme,
} from "@/types";
import { INITIAL_BOOKINGS } from "@/data/content";

const STORAGE_KEYS = {
  THEME: "rmg_theme_v1",
  LANG: "rmg_lang_v1",
  BOOKINGS: "rmg_bookings_v2",
  CART: "rmg_cart_v1",
  ORDERS: "rmg_orders_v1",
};

interface PlaceOrderInput {
  customerName: string;
  phone: string;
  email: string;
  city: string;
  address: string;
  deliveryMethod: DeliveryMethod;
  paymentMethod: PaymentMethod;
  notes: string;
}

interface AppContextValue {
  theme: Theme;
  toggleTheme: () => void;
  lang: Language;
  toggleLang: () => void;
  bookings: BookingRecord[];
  createBooking: (
    data: Omit<BookingRecord, "id" | "trackingCode" | "stage" | "createdAt">
  ) => BookingRecord;
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (item: Omit<CartItem, "quantity">, openDrawer?: boolean) => void;
  updateCartQuantity: (id: string, delta: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  orders: StoreOrder[];
  placeOrder: (input: PlaceOrderInput) => StoreOrder;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [lang, setLang] = useState<Language>("en");
  const [bookings, setBookings] = useState<BookingRecord[]>(INITIAL_BOOKINGS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<StoreOrder[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME);
      if (savedTheme === "light" || savedTheme === "dark") setTheme(savedTheme);

      const savedLang = localStorage.getItem(STORAGE_KEYS.LANG);
      if (savedLang === "en" || savedLang === "ar") setLang(savedLang);

      const savedBookings = localStorage.getItem(STORAGE_KEYS.BOOKINGS);
      if (savedBookings) {
        const parsed = JSON.parse(savedBookings) as BookingRecord[];
        if (Array.isArray(parsed) && parsed.length > 0) setBookings(parsed);
      }

      const savedCart = localStorage.getItem(STORAGE_KEYS.CART);
      if (savedCart) {
        const parsed = JSON.parse(savedCart) as CartItem[];
        if (Array.isArray(parsed)) setCart(parsed);
      }

      const savedOrders = localStorage.getItem(STORAGE_KEYS.ORDERS);
      if (savedOrders) {
        const parsed = JSON.parse(savedOrders) as StoreOrder[];
        if (Array.isArray(parsed)) setOrders(parsed);
      }
    } catch {
      // Ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
    if (hydrated) {
      try {
        localStorage.setItem(STORAGE_KEYS.THEME, theme);
      } catch {}
    }
  }, [theme, hydrated]);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    if (hydrated) {
      try {
        localStorage.setItem(STORAGE_KEYS.LANG, lang);
      } catch {}
    }
  }, [lang, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(bookings));
    } catch {}
  }, [bookings, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch {}
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch {}
  }, [orders, hydrated]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === "en" ? "ar" : "en"));
  }, []);

  const createBooking = useCallback(
    (
      data: Omit<BookingRecord, "id" | "trackingCode" | "stage" | "createdAt">
    ): BookingRecord => {
      const existingNums = bookings
        .map((b) => {
          const match = b.trackingCode.match(/RMG-(\d+)/i);
          return match ? Number.parseInt(match[1], 10) : 200;
        })
        .filter((n) => !Number.isNaN(n));
      const maxNum = Math.max(205, ...existingNums);
      const nextCode = `RMG-${maxNum + 1}`;

      const newBooking: BookingRecord = {
        ...data,
        id: `booking-${Date.now()}`,
        trackingCode: nextCode,
        stage: 0,
        createdAt: new Date().toISOString(),
        isSeeded: false,
        assignedEngineer: {
          en: "Service Reception & EV Diagnostics Desk",
          ar: "مكتب الاستقبال وتشخيص السيارات الكهربائية",
        },
        bayNumber: "RECEPTION-BAY",
        estimatedPickup: {
          en: "Confirmed upon check-in",
          ar: "يُحدد فور استلام السيارة",
        },
        diagnostics: [
          {
            label: { en: "Initial Vehicle Reception & OBD Scan", ar: "الاستلام المبدئي وفحص الكمبيوتر" },
            status: "in_progress",
            value: "Scheduled",
          },
          {
            label: { en: "System & Safety Inspection", ar: "فحص الأنظمة والأمان" },
            status: "pending",
            value: "Pending",
          },
          {
            label: { en: "Workshop Service Execution", ar: "تنفيذ أعمال الصيانة" },
            status: "pending",
            value: "Pending",
          },
          {
            label: { en: "Final Quality Assurance Check", ar: "فحص الجودة النهائي" },
            status: "pending",
            value: "Pending",
          },
        ],
      };

      setBookings((prev) => [newBooking, ...prev]);
      return newBooking;
    },
    [bookings]
  );

  const addToCart = useCallback(
    (item: Omit<CartItem, "quantity">, openDrawer = true) => {
      setCart((prev) => {
        const existing = prev.find((c) => c.id === item.id);
        if (existing) {
          return prev.map((c) =>
            c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
          );
        }
        return [...prev, { ...item, quantity: 1 }];
      });
      if (openDrawer) setCartOpen(true);
    },
    []
  );

  const updateCartQuantity = useCallback((id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.priceEgp * item.quantity, 0),
    [cart]
  );

  const placeOrder = useCallback(
    (input: PlaceOrderInput): StoreOrder => {
      const shippingEgp = input.deliveryMethod === "delivery" ? 150 : 0;
      const subtotalEgp = cart.reduce(
        (sum, item) => sum + item.priceEgp * item.quantity,
        0
      );
      const nextNum = 501 + orders.length;
      const newOrder: StoreOrder = {
        id: `order-${Date.now()}`,
        orderCode: `ORD-${nextNum}`,
        items: [...cart],
        subtotalEgp,
        shippingEgp,
        totalEgp: subtotalEgp + shippingEgp,
        ...input,
        createdAt: new Date().toISOString(),
      };
      setOrders((prev) => [newOrder, ...prev]);
      setCart([]);
      return newOrder;
    },
    [cart, orders.length]
  );

  const value = useMemo<AppContextValue>(
    () => ({
      theme,
      toggleTheme,
      lang,
      toggleLang,
      bookings,
      createBooking,
      cart,
      cartCount,
      cartSubtotal,
      cartOpen,
      setCartOpen,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      orders,
      placeOrder,
    }),
    [
      theme,
      toggleTheme,
      lang,
      toggleLang,
      bookings,
      createBooking,
      cart,
      cartCount,
      cartSubtotal,
      cartOpen,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      orders,
      placeOrder,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
