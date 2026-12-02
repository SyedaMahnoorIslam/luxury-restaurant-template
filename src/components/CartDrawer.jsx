import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaMinus, FaPlus, FaTrash, FaWhatsapp } from 'react-icons/fa';
import { DELIVERY_CHARGE, RESTAURANT_WHATSAPP_NUMBER } from '../config/restaurant';
import { useCart } from '../context/CartContext';
import { buildWhatsAppMessage, calculateOrderTotals, formatPrice } from '../utils/orderUtils';

const initialCustomer = {
  name: '',
  phone: '',
  orderType: 'delivery',
  address: '',
  instructions: '',
};

const fieldClass = 'w-full border border-white/10 bg-[#0F0F0F] px-4 py-3 text-sm text-white outline-none transition focus:border-[#D4AF37]/60 placeholder:text-[#B3B3B3]/40';

const CartDrawer = () => {
  const { items, isCartOpen, closeCart, removeItem, setQuantity } = useCart();
  const [step, setStep] = useState('cart');
  const [customer, setCustomer] = useState(initialCustomer);
  const [errors, setErrors] = useState({});
  const [checkoutMessage, setCheckoutMessage] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderWindowOpened, setOrderWindowOpened] = useState(false);
  const submitLock = useRef(false);
  const totals = useMemo(
    () => calculateOrderTotals(items, customer.orderType, DELIVERY_CHARGE),
    [items, customer.orderType]
  );

  useEffect(() => {
    if (!isCartOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCartOpen, closeCart]);

  useEffect(() => {
    if (!isCartOpen) {
      setStep('cart');
      setErrors({});
      setCheckoutMessage('');
      setOrderWindowOpened(false);
      submitLock.current = false;
    }
  }, [isCartOpen]);

  const updateCustomer = (event) => {
    const { name, value } = event.target;
    setCustomer((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
    setCheckoutMessage('');
  };

  const proceedToCheckout = () => {
    if (!items.length) return;
    setStep('checkout');
    setCheckoutMessage('');
  };

  const placeOrder = (event) => {
    event.preventDefault();
    if (submitLock.current || orderWindowOpened) return;

    const phoneDigits = customer.phone.replace(/\D/g, '');
    const nextErrors = {};
    if (!customer.name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!/^[+\d\s().-]+$/.test(customer.phone.trim()) || phoneDigits.length < 7 || phoneDigits.length > 15) {
      nextErrors.phone = 'Enter a valid contact number (7–15 digits).';
    }
    if (!customer.orderType) nextErrors.orderType = 'Select delivery or pickup.';
    if (customer.orderType === 'delivery' && !customer.address.trim()) {
      nextErrors.address = 'Please enter your delivery address.';
    }
    if (!items.length) nextErrors.cart = 'Your cart is empty.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    if (!RESTAURANT_WHATSAPP_NUMBER) {
      setCheckoutMessage('WhatsApp ordering is not configured yet. Please contact the restaurant directly.');
      return;
    }

    submitLock.current = true;
    setIsProcessing(true);
    const message = buildWhatsAppMessage({
      items,
      customer: { ...customer, phone: customer.phone.trim() },
      totals,
    });
    const url = `https://wa.me/${RESTAURANT_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    try {
      const whatsappWindow = window.open(url, '_blank');
      if (!whatsappWindow) throw new Error('The WhatsApp window was blocked by the browser.');
      whatsappWindow.opener = null;
      setOrderWindowOpened(true);
      setCheckoutMessage('WhatsApp opened with your order. Please press Send in WhatsApp to submit it. Your cart has been kept.');
    } catch {
      submitLock.current = false;
      setCheckoutMessage('Unable to open WhatsApp. Allow pop-ups for this site and try again.');
    }
    setIsProcessing(false);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.button
            type="button"
            aria-label="Close cart"
            className="fixed inset-0 z-[60] cursor-default bg-black/70 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            className="fixed inset-y-0 right-0 z-[61] flex w-full max-w-lg flex-col border-l border-[#D4AF37]/20 bg-[#111111] text-white shadow-2xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <header className="flex items-center justify-between border-b border-white/10 px-5 py-5 sm:px-7">
              <div>
                <p className="eyebrow-text mb-1">Luxury Restaurant</p>
                <h2 id="cart-title" className="text-2xl font-bold">
                  {step === 'cart' ? 'Your Cart' : 'Checkout'}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close cart"
                className="flex h-10 w-10 items-center justify-center border border-white/10 text-[#B3B3B3] transition hover:border-[#D4AF37]/50 hover:text-[#D4AF37]"
              >
                <span aria-hidden="true" className="text-2xl leading-none">×</span>
              </button>
            </header>

            {step === 'cart' ? (
              <>
                <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-7">
                  {items.length ? (
                    <ul className="space-y-5">
                      {items.map((item) => (
                        <li key={item.id} className="flex gap-4 border-b border-white/8 pb-5">
                          <img src={item.image} alt="" className="h-20 w-20 flex-shrink-0 object-cover" />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <h3 className="font-semibold leading-snug">{item.name}</h3>
                                <p className="mt-1 text-xs text-[#B3B3B3]">{formatPrice(item.price)} each</p>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeItem(item.id)}
                                aria-label={`Remove ${item.name}`}
                                className="p-1 text-[#B3B3B3] transition hover:text-red-400"
                              >
                                <FaTrash aria-hidden="true" className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <div className="mt-3 flex items-center justify-between">
                              <div className="flex items-center border border-white/10">
                                <button
                                  type="button"
                                  aria-label={`Decrease ${item.name} quantity`}
                                  disabled={item.quantity <= 1}
                                  onClick={() => setQuantity(item.id, item.quantity - 1)}
                                  className="p-2 text-[#B3B3B3] transition hover:text-[#D4AF37] disabled:opacity-30"
                                >
                                  <FaMinus aria-hidden="true" className="h-2.5 w-2.5" />
                                </button>
                                <span aria-label={`${item.quantity} items`} className="min-w-8 text-center text-sm">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  aria-label={`Increase ${item.name} quantity`}
                                  onClick={() => setQuantity(item.id, item.quantity + 1)}
                                  className="p-2 text-[#B3B3B3] transition hover:text-[#D4AF37]"
                                >
                                  <FaPlus aria-hidden="true" className="h-2.5 w-2.5" />
                                </button>
                              </div>
                              <span className="font-semibold text-[#D4AF37]">{formatPrice(item.price * item.quantity)}</span>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="flex h-full min-h-64 flex-col items-center justify-center text-center">
                      <span className="mb-5 flex h-16 w-16 items-center justify-center border border-[#D4AF37]/25 text-[#D4AF37]" aria-hidden="true">
                        <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 1.9-1.4L21 8H6" />
                          <circle cx="10" cy="20" r="1" /><circle cx="18" cy="20" r="1" />
                        </svg>
                      </span>
                      <h3 className="font-serif text-xl font-semibold">Your cart is waiting</h3>
                      <p className="mt-2 max-w-xs text-sm leading-6 text-[#B3B3B3]">
                        Explore our menu and add a dish to begin your order.
                      </p>
                      <a href="#menu" onClick={closeCart} className="btn-outline mt-6 px-6 py-3">
                        Browse Menu
                      </a>
                    </div>
                  )}
                </div>
                {items.length > 0 && (
                  <footer className="border-t border-white/10 bg-[#141414] px-5 py-5 sm:px-7">
                    <div className="flex justify-between text-sm text-[#B3B3B3]">
                      <span>Subtotal</span><span>{formatPrice(totals.subtotal)}</span>
                    </div>
                    <p className="mt-2 text-xs text-[#B3B3B3]/75">
                      Delivery charges are calculated at checkout.
                    </p>
                    <button type="button" onClick={proceedToCheckout} className="btn-primary mt-5 w-full">
                      Proceed to Checkout
                    </button>
                  </footer>
                )}
              </>
            ) : (
              <form onSubmit={placeOrder} noValidate className="flex min-h-0 flex-1 flex-col">
                <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:px-7">
                  <button
                    type="button"
                    onClick={() => setStep('cart')}
                    className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37] hover:text-[#E8C84A]"
                  >
                    ← Back to cart
                  </button>
                  <div className="space-y-2">
                    <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B3B3B3]" htmlFor="order-name">Full Name</label>
                    <input id="order-name" name="name" autoComplete="name" value={customer.name} onChange={updateCustomer} className={fieldClass} placeholder="Your full name" />
                    {errors.name && <p role="alert" className="text-xs text-red-400">{errors.name}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B3B3B3]" htmlFor="order-phone">WhatsApp / Contact Number</label>
                    <input id="order-phone" name="phone" type="tel" autoComplete="tel" value={customer.phone} onChange={updateCustomer} className={fieldClass} placeholder="Enter your contact number" />
                    {errors.phone && <p role="alert" className="text-xs text-red-400">{errors.phone}</p>}
                  </div>
                  <fieldset>
                    <legend className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B3B3B3]">Order Type</legend>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { value: 'delivery', label: 'Home Delivery' },
                        { value: 'pickup', label: 'Pickup / Takeaway' },
                      ].map((option) => (
                        <label key={option.value} className={`cursor-pointer border px-3 py-3 text-center text-xs transition ${customer.orderType === option.value ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#D4AF37]' : 'border-white/10 text-[#B3B3B3]'}`}>
                          <input className="sr-only" type="radio" name="orderType" value={option.value} checked={customer.orderType === option.value} onChange={updateCustomer} />
                          {option.label}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  {customer.orderType === 'delivery' && (
                    <div className="space-y-2">
                      <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B3B3B3]" htmlFor="order-address">Delivery Address</label>
                      <textarea id="order-address" name="address" autoComplete="street-address" rows="3" value={customer.address} onChange={updateCustomer} className={`${fieldClass} resize-y`} placeholder="Street, area, and city" />
                      {errors.address && <p role="alert" className="text-xs text-red-400">{errors.address}</p>}
                    </div>
                  )}
                  <div className="space-y-2">
                    <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B3B3B3]" htmlFor="order-instructions">Special Instructions <span className="normal-case tracking-normal text-[#B3B3B3]/60">(optional)</span></label>
                    <textarea id="order-instructions" name="instructions" rows="2" value={customer.instructions} onChange={updateCustomer} className={`${fieldClass} resize-y`} placeholder="Anything we should know?" />
                  </div>

                  <section aria-label="Order summary" className="border border-white/10 bg-[#141414] p-4">
                    <h3 className="mb-3 font-serif text-lg font-semibold">Order Summary</h3>
                    <ul className="space-y-2">
                      {items.map((item) => (
                        <li key={item.id} className="flex justify-between gap-3 text-xs text-[#B3B3B3]">
                          <span>{item.name} × {item.quantity}</span>
                          <span className="whitespace-nowrap">{formatPrice(item.price * item.quantity)}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 space-y-2 border-t border-white/10 pt-3 text-xs">
                      <div className="flex justify-between text-[#B3B3B3]"><span>Subtotal</span><span>{formatPrice(totals.subtotal)}</span></div>
                      <div className="flex justify-between text-[#B3B3B3]"><span>Delivery</span><span>{formatPrice(totals.delivery)}</span></div>
                      <div className="flex justify-between pt-1 text-sm font-semibold text-white"><span>Grand Total</span><span className="text-[#D4AF37]">{formatPrice(totals.total)}</span></div>
                    </div>
                  </section>
                </div>
                <footer className="border-t border-white/10 bg-[#141414] px-5 py-5 sm:px-7">
                  {checkoutMessage && (
                    <p role="status" className="mb-3 text-xs leading-5 text-[#D4AF37]">{checkoutMessage}</p>
                  )}
                  <button type="submit" disabled={isProcessing || orderWindowOpened} className="inline-flex w-full items-center justify-center gap-2 bg-[#22C55E] px-5 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[#16a34a] disabled:cursor-not-allowed disabled:opacity-60">
                    <FaWhatsapp aria-hidden="true" className="h-4 w-4" />
                    {orderWindowOpened ? 'WhatsApp Opened' : isProcessing ? 'Opening WhatsApp…' : 'Place Order via WhatsApp'}
                  </button>
                  <p className="mt-3 text-center text-[10px] leading-5 text-[#B3B3B3]/70">
                    Your order is not submitted until you press Send in WhatsApp. Your cart will remain saved.
                  </p>
                </footer>
              </form>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
