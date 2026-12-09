"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  X,
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  Truck,
  Store,
  CheckCircle2,
  CreditCard,
  MessageCircle,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { DeliveryMethod, PaymentMethod, StoreOrder } from "@/types";
import { buildWhatsAppInquiryUrl } from "@/data/content";

export default function CartDrawer() {
  const {
    lang,
    cart,
    cartSubtotal,
    cartOpen,
    setCartOpen,
    updateCartQuantity,
    removeFromCart,
    placeOrder,
  } = useApp();

  const [step, setStep] = useState<"cart" | "checkout" | "success">("cart");
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("6th of October / Giza");
  const [address, setAddress] = useState("");
  const [deliveryMethod, setDeliveryMethod] =
    useState<DeliveryMethod>("delivery");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cod");
  const [notes, setNotes] = useState("");
  const [confirmedOrder, setConfirmedOrder] = useState<StoreOrder | null>(null);

  if (!cartOpen) return null;

  const isAr = lang === "ar";
  const shippingEgp = deliveryMethod === "delivery" && cart.length > 0 ? 150 : 0;
  const totalEgp = cartSubtotal + shippingEgp;
  const DirectionalArrow = isAr ? ArrowLeft : ArrowRight;

  const formatEgp = (amount: number) =>
    `${amount.toLocaleString("en-US")} ${isAr ? "ج.م" : "EGP"}`;

  const handleClose = () => {
    setCartOpen(false);
    if (step === "success") {
      setStep("cart");
      setConfirmedOrder(null);
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    const order = placeOrder({
      customerName: customerName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      city: city.trim(),
      address:
        deliveryMethod === "pickup"
          ? "6th of October Main Center Pickup"
          : address.trim(),
      deliveryMethod,
      paymentMethod,
      notes: notes.trim(),
    });
    setConfirmedOrder(order);
    setStep("success");
    setCustomerName("");
    setPhone("");
    setEmail("");
    setAddress("");
    setNotes("");
  };

  const inputBase =
    "w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] px-3.5 py-2.5 text-sm text-[#0F172A] dark:text-[#F8FAFC] placeholder:text-[#94A3B8] focus:border-[#0EA5E9] focus:outline-none";

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
    >
      {/* Backdrop click to close */}
      <div className="flex-1" onClick={handleClose} />

      {/* Drawer Panel */}
      <div className="flex h-full w-full max-w-md flex-col border-s border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E2E8F0] dark:border-[#1E293B] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#0EA5E9]" />
            <h2 className="text-base font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
              {step === "cart" &&
                (isAr ? "سلة المشتريات" : "Your Shopping Cart")}
              {step === "checkout" &&
                (isAr ? "إتمام الطلب أونلاين" : "Complete Online Order")}
              {step === "success" &&
                (isAr ? "تم تأكيد الطلب!" : "Order Confirmed!")}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="rounded-lg p-1.5 text-[#64748B] hover:bg-slate-100 dark:hover:bg-[#1E293B] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {step === "cart" && (
            <>
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12 space-y-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0EA5E9]/10 text-[#0EA5E9]">
                    <ShoppingBag className="h-8 w-8" />
                  </div>
                  <div>
                    <div className="text-base font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                      {isAr ? "السلة فارغة حالياً" : "Your cart is empty"}
                    </div>
                    <p className="mt-1 text-xs text-[#64748B] dark:text-[#94A3B8]">
                      {isAr
                        ? "تصفح شواحن السيارات الكهربائية والمحولات وأضفها للسلة للطلب المباشر."
                        : "Browse EV chargers & adapters and add items to order online."}
                    </p>
                  </div>
                  <div className="flex flex-wrap justify-center gap-2 pt-2">
                    <Link
                      href="/ev-chargers"
                      onClick={() => setCartOpen(false)}
                      className="rounded-xl bg-[#0EA5E9] px-4 py-2 text-xs font-bold text-white hover:bg-[#0284C7]"
                    >
                      {isAr ? "تصفح الشواحن" : "Browse Chargers"}
                    </Link>
                    <Link
                      href="/ev-accessories"
                      onClick={() => setCartOpen(false)}
                      className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] px-4 py-2 text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC] hover:border-[#0EA5E9]"
                    >
                      {isAr ? "تصفح المحولات" : "Browse Adapters"}
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] p-4"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-sm font-extrabold text-[#0F172A] dark:text-[#F8FAFC] leading-snug">
                            {item.name}
                          </div>
                          <div className="mt-0.5 text-[11px] font-semibold text-[#64748B]">
                            {item.specLabel}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          aria-label="Remove item"
                          className="text-[#94A3B8] hover:text-[#EF4444] cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <span className="text-sm font-extrabold text-[#0EA5E9]">
                          {formatEgp(item.priceEgp * item.quantity)}
                        </span>
                        <div className="flex items-center gap-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] px-2 py-1">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.id, -1)}
                            className="text-[#64748B] hover:text-[#0EA5E9] cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-5 text-center text-xs font-extrabold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.id, 1)}
                            className="text-[#64748B] hover:text-[#0EA5E9] cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {step === "checkout" && (
            <form
              id="rmg-checkout-form"
              onSubmit={handlePlaceOrder}
              className="space-y-4"
            >
              {/* Delivery Method */}
              <div>
                <div className="text-xs font-bold text-[#334155] dark:text-[#CBD5E1] mb-2">
                  {isAr ? "طريقة الاستلام" : "Delivery Method"}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod("delivery")}
                    className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-xs font-bold cursor-pointer ${
                      deliveryMethod === "delivery"
                        ? "border-[#0EA5E9] bg-[#0EA5E9]/10 text-[#0EA5E9]"
                        : "border-[#E2E8F0] dark:border-[#1E293B] text-[#64748B]"
                    }`}
                  >
                    <Truck className="h-4 w-4" />
                    <span>{isAr ? "توصيل للمنزل" : "Home Delivery"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod("pickup")}
                    className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-xs font-bold cursor-pointer ${
                      deliveryMethod === "pickup"
                        ? "border-[#0EA5E9] bg-[#0EA5E9]/10 text-[#0EA5E9]"
                        : "border-[#E2E8F0] dark:border-[#1E293B] text-[#64748B]"
                    }`}
                  >
                    <Store className="h-4 w-4" />
                    <span>{isAr ? "استلام من المركز" : "Center Pickup"}</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#334155] dark:text-[#CBD5E1] mb-1">
                  {isAr ? "الاسم بالكامل *" : "Full Name *"}
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder={isAr ? "مثال: محمد طارق" : "e.g., Mohamed Tarek"}
                  className={inputBase}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#334155] dark:text-[#CBD5E1] mb-1">
                    {isAr ? "رقم الهاتف *" : "Phone Number *"}
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="010xxxxxxxx"
                    className={inputBase}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#334155] dark:text-[#CBD5E1] mb-1">
                    {isAr ? "البريد الإلكتروني" : "Email"}
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className={inputBase}
                  />
                </div>
              </div>

              {deliveryMethod === "delivery" && (
                <>
                  <div>
                    <label className="block text-xs font-bold text-[#334155] dark:text-[#CBD5E1] mb-1">
                      {isAr ? "المدينة / المحافظة *" : "City / Governorate *"}
                    </label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className={inputBase}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#334155] dark:text-[#CBD5E1] mb-1">
                      {isAr ? "العنوان بالتفصيل *" : "Full Delivery Address *"}
                    </label>
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder={
                        isAr
                          ? "الشارع، رقم العمارة، الدور..."
                          : "Street, Building, Compound..."
                      }
                      className={inputBase}
                    />
                  </div>
                </>
              )}

              {/* Payment Method */}
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#334155] dark:text-[#CBD5E1] mb-2">
                  <CreditCard className="h-3.5 w-3.5 text-[#0EA5E9]" />
                  <span>{isAr ? "طريقة الدفع" : "Payment Method"}</span>
                </div>
                <div className="space-y-2">
                  {[
                    {
                      id: "cod" as PaymentMethod,
                      label: isAr
                        ? "الدفع كاش عند الاستلام"
                        : "Cash on Delivery / Pickup",
                    },
                    {
                      id: "instapay" as PaymentMethod,
                      label: isAr
                        ? "تحويل InstaPay (تأكيد فوري)"
                        : "InstaPay Transfer (Instant Confirmation)",
                    },
                    {
                      id: "card_on_delivery" as PaymentMethod,
                      label: isAr
                        ? "بطاقة بنكية عند الاستلام"
                        : "Card on Delivery / POS",
                    },
                  ].map((pm) => (
                    <label
                      key={pm.id}
                      className={`flex items-center gap-2.5 rounded-xl border p-2.5 text-xs font-bold cursor-pointer ${
                        paymentMethod === pm.id
                          ? "border-[#0EA5E9] bg-[#0EA5E9]/10 text-[#0F172A] dark:text-white"
                          : "border-[#E2E8F0] dark:border-[#1E293B] text-[#64748B]"
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        checked={paymentMethod === pm.id}
                        onChange={() => setPaymentMethod(pm.id)}
                        className="accent-[#0EA5E9]"
                      />
                      <span>{pm.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#334155] dark:text-[#CBD5E1] mb-1">
                  {isAr ? "ملاحظات (اختياري)" : "Order Notes (Optional)"}
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={
                    isAr
                      ? "اذكر موديل سيارتك للتأكد من توافق المنفذ..."
                      : "Mention your EV model to confirm connector fit..."
                  }
                  className={inputBase}
                />
              </div>
            </form>
          )}

          {step === "success" && confirmedOrder && (
            <div className="py-6 text-center space-y-5">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-500">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                  {isAr ? "تم استلام طلبك بنجاح!" : "Order Placed Successfully!"}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#64748B] dark:text-[#94A3B8]">
                  {isAr
                    ? "سيتواصل معك فريق المبيعات لتأكيد موعد التوصيل أو الاستلام."
                    : "Our sales team will contact you shortly to confirm delivery or center pickup."}
                </p>
              </div>

              <div className="rounded-2xl border border-[#0EA5E9]/40 bg-[#0EA5E9]/10 p-4">
                <div className="text-[11px] font-bold uppercase text-[#0EA5E9]">
                  {isAr ? "رقم الطلب" : "Order Reference"}
                </div>
                <div className="mt-1 font-mono text-2xl font-extrabold text-[#0F172A] dark:text-white">
                  {confirmedOrder.orderCode}
                </div>
                <div className="mt-1 text-xs font-bold text-[#475569] dark:text-[#CBD5E1]">
                  {formatEgp(confirmedOrder.totalEgp)}
                </div>
              </div>

              <a
                href={buildWhatsAppInquiryUrl(
                  `Order ${confirmedOrder.orderCode} - ${confirmedOrder.customerName} (${confirmedOrder.phone})\nItems: ${confirmedOrder.items
                    .map((i) => `${i.name} x${i.quantity}`)
                    .join(", ")}\nTotal: ${confirmedOrder.totalEgp} EGP`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-4 py-3 text-xs font-extrabold text-white"
              >
                <MessageCircle className="h-4 w-4" />
                <span>
                  {isAr
                    ? "أرسل ملخص الطلب عبر واتساب"
                    : "Send Order Summary on WhatsApp"}
                </span>
              </a>
            </div>
          )}
        </div>

        {/* Footer Totals & Action Buttons */}
        {step !== "success" && cart.length > 0 && (
          <div className="border-t border-[#E2E8F0] dark:border-[#1E293B] p-5 space-y-3 bg-[#F8FAFC] dark:bg-[#0B0F19]">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[#64748B] dark:text-[#94A3B8]">
                <span>{isAr ? "المجموع الفرعي" : "Subtotal"}</span>
                <span className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                  {formatEgp(cartSubtotal)}
                </span>
              </div>
              <div className="flex justify-between text-[#64748B] dark:text-[#94A3B8]">
                <span>{isAr ? "الشحن" : "Shipping"}</span>
                <span className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                  {shippingEgp === 0
                    ? isAr
                      ? "مجاني"
                      : "Free"
                    : formatEgp(shippingEgp)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#E2E8F0] dark:border-[#1E293B] pt-2 text-sm font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                <span>{isAr ? "الإجمالي" : "Total"}</span>
                <span className="text-[#0EA5E9]">{formatEgp(totalEgp)}</span>
              </div>
            </div>

            {step === "cart" ? (
              <button
                type="button"
                onClick={() => setStep("checkout")}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#EF4444] hover:bg-[#DC2626] px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-[#EF4444]/25 cursor-pointer"
              >
                <span>{isAr ? "متابعة لإتمام الطلب" : "Proceed to Checkout"}</span>
                <DirectionalArrow className="h-4 w-4" />
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setStep("cart")}
                  className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] px-4 py-3 text-xs font-bold text-[#475569] dark:text-[#CBD5E1] cursor-pointer"
                >
                  {isAr ? "رجوع" : "Back"}
                </button>
                <button
                  type="submit"
                  form="rmg-checkout-form"
                  className="flex-1 rounded-xl bg-[#EF4444] hover:bg-[#DC2626] px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-[#EF4444]/25 cursor-pointer"
                >
                  {isAr ? "تأكيد الطلب الآن" : "Place Order Now"}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
