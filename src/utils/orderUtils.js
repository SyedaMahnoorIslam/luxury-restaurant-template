import { CURRENCY_SYMBOL } from '../config/restaurant';

export const parseMenuPrice = (price) => {
  const amountText = String(price).replace(/[^\d.]/g, '');
  const amount = Number(amountText);
  if (!amountText || !Number.isFinite(amount) || amount < 0) {
    throw new Error(`Invalid menu price: ${price}`);
  }
  return amount;
};

export const formatPrice = (amount) =>
  `${CURRENCY_SYMBOL} ${Number(amount).toLocaleString('en-PK')}`;

export const calculateOrderTotals = (items, orderType, deliveryCharge) => {
  const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);
  const delivery = orderType === 'delivery' ? deliveryCharge : 0;
  return { subtotal, delivery, total: subtotal + delivery };
};

export const buildWhatsAppMessage = ({ items, customer, totals }) => {
  const orderType = customer.orderType === 'delivery' ? 'Home Delivery' : 'Pickup / Takeaway';
  const lines = items.map((item, index) => [
    `${index + 1}. ${item.name}`,
    `Quantity: ${item.quantity}`,
    `Unit Price: ${formatPrice(item.price)}`,
    `Total: ${formatPrice(item.price * item.quantity)}`,
  ].join('\n'));

  return [
    'Hello! I would like to place an order.',
    '',
    '*NEW RESTAURANT ORDER*',
    '',
    '*Customer Details*',
    `Name: ${customer.name.trim()}`,
    `Contact: ${customer.phone.trim()}`,
    `Order Type: ${orderType}`,
    ...(customer.orderType === 'delivery' ? [`Address: ${customer.address.trim()}`] : []),
    '',
    '*ORDER DETAILS*',
    '',
    ...lines,
    '',
    '---',
    '',
    `Subtotal: ${formatPrice(totals.subtotal)}`,
    `Delivery: ${formatPrice(totals.delivery)}`,
    `Grand Total: ${formatPrice(totals.total)}`,
    '',
    'Special Instructions:',
    customer.instructions.trim() || 'None',
    '',
    'Please confirm my order.',
    '',
    'Thank you!',
  ].join('\n');
};
