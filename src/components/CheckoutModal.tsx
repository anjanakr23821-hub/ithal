import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  ShieldCheck,
  Smartphone,
  Wallet,
  X,
} from 'lucide-react';
import {
  FREE_SHIPPING_THRESHOLD,
  PROMO_CODES,
  STANDARD_SHIPPING_FEE,
  formatUSD,
} from '../data/bags';
import { Bag, CartItem, OrderReceipt, ShippingDetails } from '../types/bag';

interface CheckoutModalProps {
  open: boolean;
  items: CartItem[];
  bagMap: Record<string, Bag>;
  appliedPromo: string | null;
  onClose: () => void;
  onOrderComplete: (receipt: OrderReceipt) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  open,
  items,
  bagMap,
  appliedPromo,
  onClose,
  onOrderComplete,
}) => {
  const [step, setStep] = useState<'shipping' | 'payment' | 'confirmation'>(
    'shipping',
  );
  const [shipping, setShipping] = useState<ShippingDetails>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'United States',
  });
  const [paymentMethod, setPaymentMethod] = useState<
    'Card' | 'Apple Pay' | 'Express Link'
  >('Card');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  useEffect(() => {
    if (!open) return;
    setStep('shipping');
    setErrors({});
    setReceipt(null);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => {
    const bag = bagMap[item.bagId];
    return sum + (bag ? bag.price * item.quantity : 0);
  }, 0);
  const promoDef = appliedPromo ? PROMO_CODES[appliedPromo] : undefined;
  const discount = promoDef ? Math.round(subtotal * promoDef.rate) : 0;
  const afterDiscount = Math.max(0, subtotal - discount);
  const shippingFee =
    afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  const total = afterDiscount + shippingFee;

  const validateShipping = (): boolean => {
    const next: Record<string, string> = {};
    if (shipping.fullName.trim().length < 2)
      next.fullName = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(shipping.email.trim()))
      next.email = 'Enter a valid email address.';
    if (shipping.phone.trim().length < 7)
      next.phone = 'Enter a contact phone number.';
    if (shipping.address.trim().length < 5)
      next.address = 'Enter your delivery street address.';
    if (shipping.city.trim().length < 2) next.city = 'Enter your city.';
    if (shipping.postalCode.trim().length < 3)
      next.postalCode = 'Enter a postal code.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateShipping()) {
      setStep('payment');
    }
  };

  const handlePlaceOrder = () => {
    const idNumber = Math.floor(10000 + Math.random() * 89999);
    const created: OrderReceipt = {
      orderId: `ITH-${idNumber}`,
      placedAt: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
      items: items.map((item) => ({
        name: bagMap[item.bagId]?.name || 'ithal Handbag',
        selectedColor: item.selectedColor,
        quantity: item.quantity,
        unitPrice: bagMap[item.bagId]?.price || 0,
      })),
      subtotal,
      discount,
      shipping: shippingFee,
      total,
      promoCode: appliedPromo || undefined,
      paymentMethod,
      shippingDetails: { ...shipping },
    };
    setReceipt(created);
    setStep('confirmation');
    onOrderComplete(created);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label="Express Checkout"
    >
      <div
        className="fixed inset-0 bg-[#1C1917]/58 backdrop-blur-[2px] animate-backdrop-in"
        onClick={onClose}
      />

      <div className="relative z-10 w-full h-full sm:h-auto sm:max-h-[92vh] max-w-2xl bg-[#FAF8F5] border border-[#E0D8CC] shadow-2xl flex flex-col overflow-hidden animate-modal-in">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E6E0D5] bg-[#F5F1EB]">
          <div>
            <h2 className="font-serif text-[28px] leading-none text-[#1C1917]">
              {step === 'confirmation' ? 'Order Confirmed' : 'Express Checkout'}
            </h2>
            {step !== 'confirmation' && (
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#78716C] mt-1.5">
                <span className={step === 'shipping' ? 'text-[#1C1917] font-semibold' : ''}>
                  1. Shipping Details
                </span>
                <span className="mx-2">·</span>
                <span className={step === 'payment' ? 'text-[#1C1917] font-semibold' : ''}>
                  2. Payment Summary
                </span>
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout"
            className="p-2 text-[#1C1917] hover:text-[#9A6B4C] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto ithal-scroll p-6 sm:p-8">
          {step === 'shipping' && (
            <form onSubmit={handleToPayment} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#57514C] font-medium mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={shipping.fullName}
                    onChange={(e) =>
                      setShipping({ ...shipping, fullName: e.target.value })
                    }
                    placeholder="Maya Menon"
                    className="w-full bg-[#FFFFFF] border border-[#D4CCC0] px-3.5 py-2.5 text-[14px] focus:outline-none focus:border-[#9A6B4C]"
                  />
                  {errors.fullName && (
                    <p className="text-[11px] text-[#9A4336] mt-1">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#57514C] font-medium mb-1.5">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    value={shipping.phone}
                    onChange={(e) =>
                      setShipping({ ...shipping, phone: e.target.value })
                    }
                    placeholder="+1 (212) 555-0194"
                    className="w-full bg-[#FFFFFF] border border-[#D4CCC0] px-3.5 py-2.5 text-[14px] tabular-nums focus:outline-none focus:border-[#9A6B4C]"
                  />
                  {errors.phone && (
                    <p className="text-[11px] text-[#9A4336] mt-1">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.14em] text-[#57514C] font-medium mb-1.5">
                  Email *
                </label>
                <input
                  type="email"
                  value={shipping.email}
                  onChange={(e) =>
                    setShipping({ ...shipping, email: e.target.value })
                  }
                  placeholder="maya@example.com"
                  className="w-full bg-[#FFFFFF] border border-[#D4CCC0] px-3.5 py-2.5 text-[14px] focus:outline-none focus:border-[#9A6B4C]"
                />
                {errors.email && (
                  <p className="text-[11px] text-[#9A4336] mt-1">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.14em] text-[#57514C] font-medium mb-1.5">
                  Street Address *
                </label>
                <input
                  type="text"
                  value={shipping.address}
                  onChange={(e) =>
                    setShipping({ ...shipping, address: e.target.value })
                  }
                  placeholder="142 Mercer Street, Apt 4A"
                  className="w-full bg-[#FFFFFF] border border-[#D4CCC0] px-3.5 py-2.5 text-[14px] focus:outline-none focus:border-[#9A6B4C]"
                />
                {errors.address && (
                  <p className="text-[11px] text-[#9A4336] mt-1">
                    {errors.address}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#57514C] font-medium mb-1.5">
                    City *
                  </label>
                  <input
                    type="text"
                    value={shipping.city}
                    onChange={(e) =>
                      setShipping({ ...shipping, city: e.target.value })
                    }
                    placeholder="New York"
                    className="w-full bg-[#FFFFFF] border border-[#D4CCC0] px-3.5 py-2.5 text-[14px] focus:outline-none focus:border-[#9A6B4C]"
                  />
                  {errors.city && (
                    <p className="text-[11px] text-[#9A4336] mt-1">
                      {errors.city}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#57514C] font-medium mb-1.5">
                    Postal Code *
                  </label>
                  <input
                    type="text"
                    value={shipping.postalCode}
                    onChange={(e) =>
                      setShipping({ ...shipping, postalCode: e.target.value })
                    }
                    placeholder="10012"
                    className="w-full bg-[#FFFFFF] border border-[#D4CCC0] px-3.5 py-2.5 text-[14px] tabular-nums focus:outline-none focus:border-[#9A6B4C]"
                  />
                  {errors.postalCode && (
                    <p className="text-[11px] text-[#9A4336] mt-1">
                      {errors.postalCode}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#57514C] font-medium mb-1.5">
                    Country
                  </label>
                  <select
                    value={shipping.country}
                    onChange={(e) =>
                      setShipping({ ...shipping, country: e.target.value })
                    }
                    className="w-full bg-[#FFFFFF] border border-[#D4CCC0] px-3 py-2.5 text-[14px] focus:outline-none focus:border-[#9A6B4C]"
                  >
                    <option>United States</option>
                    <option>United Kingdom</option>
                    <option>Canada</option>
                    <option>India</option>
                    <option>Singapore</option>
                    <option>France</option>
                  </select>
                </div>
              </div>

              <div className="pt-5 border-t border-[#E6E0D5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span className="text-[13px] text-[#78716C] tabular-nums">
                  Order Total:{' '}
                  <strong className="text-[17px] text-[#1C1917] font-semibold">
                    {formatUSD(total)}
                  </strong>
                </span>
                <button
                  type="submit"
                  className="btn-espresso px-8 py-3.5 text-[12px] uppercase tracking-[0.16em] font-semibold cursor-pointer"
                >
                  Continue to Payment
                </button>
              </div>
            </form>
          )}

          {step === 'payment' && (
            <div className="space-y-6">
              <button
                type="button"
                onClick={() => setStep('shipping')}
                className="inline-flex items-center gap-1.5 text-[12px] uppercase tracking-[0.12em] text-[#78716C] hover:text-[#1C1917] cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back to Shipping
              </button>

              <div className="p-4 bg-[#F2EFE9] border border-[#E5DFD5] text-[13px]">
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#9A6B4C] font-semibold mb-1">
                  Delivering To
                </p>
                <p className="font-medium text-[#1C1917]">
                  {shipping.fullName} · {shipping.phone}
                </p>
                <p className="text-[#57514C] mt-0.5 tabular-nums">
                  {shipping.address}, {shipping.city} {shipping.postalCode},{' '}
                  {shipping.country}
                </p>
              </div>

              <div>
                <h3 className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#1C1917] mb-3">
                  Payment Method
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {(
                    [
                      { id: 'Card', icon: <CreditCard className="w-4 h-4" /> },
                      { id: 'Apple Pay', icon: <Smartphone className="w-4 h-4" /> },
                      { id: 'Express Link', icon: <Wallet className="w-4 h-4" /> },
                    ] as const
                  ).map((opt) => {
                    const active = paymentMethod === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPaymentMethod(opt.id)}
                        className={`p-3.5 border flex items-center justify-center gap-2 text-[13px] font-medium transition-colors cursor-pointer ${
                          active
                            ? 'border-[#1C1917] bg-[#FFFFFF] text-[#1C1917] ring-1 ring-[#1C1917]'
                            : 'border-[#D4CCC0] text-[#57514C] hover:border-[#9A6B4C]'
                        }`}
                      >
                        {opt.icon}
                        <span>{opt.id}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-[#E6E0D5] pt-4 space-y-2 text-[13px] tabular-nums">
                {items.map((item) => (
                  <div
                    key={item.key}
                    className="flex justify-between text-[#57514C]"
                  >
                    <span>
                      {item.quantity} × {bagMap[item.bagId]?.name} ({item.selectedColor})
                    </span>
                    <span>
                      {formatUSD((bagMap[item.bagId]?.price || 0) * item.quantity)}
                    </span>
                  </div>
                ))}
                {discount > 0 && (
                  <div className="flex justify-between text-[#9A6B4C]">
                    <span>Promo ({appliedPromo})</span>
                    <span>−{formatUSD(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#57514C]">
                  <span>Shipping</span>
                  <span>
                    {shippingFee === 0 ? 'Complimentary' : formatUSD(shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between pt-2.5 border-t border-[#E0D8CC] text-[17px] font-semibold text-[#1C1917]">
                  <span>Total Due</span>
                  <span>{formatUSD(total)}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="inline-flex items-center gap-1.5 text-[12px] text-[#78716C]">
                  <ShieldCheck className="w-4 h-4 text-[#9A6B4C]" />
                  Mock checkout — no card is charged.
                </p>
                <button
                  type="button"
                  onClick={handlePlaceOrder}
                  className="btn-cognac px-8 py-3.5 text-[12px] uppercase tracking-[0.16em] font-semibold cursor-pointer tabular-nums"
                >
                  Place Order · {formatUSD(total)}
                </button>
              </div>
            </div>
          )}

          {step === 'confirmation' && receipt && (
            <div className="text-center py-4 space-y-6">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#F2EFE9] border border-[#9A6B4C]/40 flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7 text-[#9A6B4C]" strokeWidth={1.6} />
              </div>

              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#9A6B4C] font-semibold tabular-nums">
                  Order #{receipt.orderId} · {receipt.placedAt}
                </p>
                <h3 className="font-serif text-[34px] leading-tight text-[#1C1917] mt-2">
                  Thank you, {receipt.shippingDetails.fullName.split(' ')[0]}.
                </h3>
                <p className="text-[14px] text-[#78716C] mt-2 max-w-md mx-auto leading-relaxed">
                  Your order receipt has been prepared for{' '}
                  <strong className="font-medium text-[#1C1917]">
                    {receipt.shippingDetails.email}
                  </strong>
                  . Every ithal piece ships wrapped in organic cotton dust bags.
                </p>
              </div>

              <div className="text-left bg-[#F2EFE9] border border-[#E5DFD5] p-5 space-y-3 text-[13px] tabular-nums">
                <ul className="space-y-2">
                  {receipt.items.map((line, i) => (
                    <li key={`${line.name}-${i}`} className="flex justify-between gap-4">
                      <span className="text-[#1C1917]">
                        {line.quantity} × {line.name}{' '}
                        <span className="text-[#78716C]">
                          ({line.selectedColor})
                        </span>
                      </span>
                      <span className="font-medium text-[#1C1917] shrink-0">
                        {formatUSD(line.unitPrice * line.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
                {receipt.discount > 0 && (
                  <div className="flex justify-between text-[#9A6B4C]">
                    <span>Discount ({receipt.promoCode})</span>
                    <span>−{formatUSD(receipt.discount)}</span>
                  </div>
                )}
                <div className="flex justify-between pt-3 border-t border-[#DED6C8] text-[15px] font-semibold text-[#1C1917]">
                  <span>Total Paid ({receipt.paymentMethod})</span>
                  <span>{formatUSD(receipt.total)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="btn-espresso px-8 py-3.5 text-[12px] uppercase tracking-[0.16em] font-semibold cursor-pointer"
              >
                Continue Exploring ithal
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
