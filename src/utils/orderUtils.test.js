import { buildWhatsAppMessage, calculateOrderTotals, parseMenuPrice } from './orderUtils';

test('calculates delivery and pickup totals from current menu prices', () => {
  const items = [
    { name: 'Dish One', price: parseMenuPrice('₨ 4,200'), quantity: 2 },
    { name: 'Dish Two', price: parseMenuPrice('₨ 950'), quantity: 1 },
  ];

  expect(calculateOrderTotals(items, 'delivery', 350)).toEqual({
    subtotal: 9350,
    delivery: 350,
    total: 9700,
  });
  expect(calculateOrderTotals(items, 'pickup', 350)).toEqual({
    subtotal: 9350,
    delivery: 0,
    total: 9350,
  });
});

test('builds the WhatsApp order message from actual items and customer details', () => {
  const items = [{ name: 'Dish One', price: 4200, quantity: 2 }];
  const customer = {
    name: 'A Customer',
    phone: '+92 300 1234567',
    orderType: 'delivery',
    address: 'Main Street',
    instructions: 'No chilli',
  };
  const totals = calculateOrderTotals(items, customer.orderType, 300);
  const message = buildWhatsAppMessage({ items, customer, totals });

  expect(message).toContain('Name: A Customer');
  expect(message).toContain('Order Type: Home Delivery');
  expect(message).toContain('Address: Main Street');
  expect(message).toContain('Dish One\nQuantity: 2\nUnit Price: ₨ 4,200\nTotal: ₨ 8,400');
  expect(message).toContain('Grand Total: ₨ 8,700');
  expect(message).toContain('Special Instructions:\nNo chilli');
});

test('rejects invalid menu prices rather than adding them to a cart', () => {
  expect(() => parseMenuPrice('not a price')).toThrow('Invalid menu price');
});
