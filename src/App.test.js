<<<<<<< HEAD
import { fireEvent, render, screen, within } from '@testing-library/react';
import CartDrawer from './components/CartDrawer';
import MenuCard from './components/MenuCard';
import { RESTAURANT_WHATSAPP_NUMBER } from './config/restaurant';
import Navbar from './sections/Navbar';
import { CartProvider } from './context/CartContext';
import menuData from './data/menuData';

beforeEach(() => {
  window.localStorage.clear();
});

test('customers can update a cart, validate checkout, and prepare a WhatsApp order', () => {
  const item = menuData[0].items[0];
  const secondItem = menuData[0].items[1];
  render(
    <CartProvider>
      <Navbar />
      <MenuCard item={item} />
      <MenuCard item={secondItem} />
      <CartDrawer />
    </CartProvider>
  );

  fireEvent.click(screen.getByRole('button', { name: `Add ${item.name} to cart` }));
  fireEvent.click(screen.getByRole('button', { name: `Add ${item.name} to cart` }));
  fireEvent.click(screen.getByRole('button', { name: `Add ${secondItem.name} to cart` }));
  fireEvent.click(screen.getAllByRole('button', { name: 'Open cart, 3 items' })[0]);

  const cart = screen.getByRole('dialog');
  expect(within(cart).getByRole('heading', { name: 'Your Cart' })).toBeInTheDocument();
  expect(within(cart).getByText(item.name)).toBeInTheDocument();
  expect(within(cart).getByText('₨ 8,400')).toBeInTheDocument();

  fireEvent.click(within(cart).getByRole('button', { name: `Increase ${item.name} quantity` }));
  expect(within(cart).getByText('₨ 12,600')).toBeInTheDocument();
  fireEvent.click(within(cart).getByRole('button', { name: `Decrease ${item.name} quantity` }));
  fireEvent.click(within(cart).getByRole('button', { name: `Remove ${secondItem.name}` }));
  expect(within(cart).queryByText(secondItem.name)).not.toBeInTheDocument();

  fireEvent.click(within(cart).getByRole('button', { name: 'Proceed to Checkout' }));
  fireEvent.click(screen.getByRole('button', { name: 'Place Order via WhatsApp' }));
  expect(screen.getByText('Please enter your full name.')).toBeInTheDocument();
  expect(screen.getByText('Enter a valid contact number (7–15 digits).')).toBeInTheDocument();
  expect(screen.getByText('Please enter your delivery address.')).toBeInTheDocument();

  fireEvent.change(screen.getByLabelText('Full Name'), { target: { value: 'Alex Customer' } });
  fireEvent.change(screen.getByLabelText('WhatsApp / Contact Number'), { target: { value: '+92 300 1234567' } });
  fireEvent.change(screen.getByLabelText('Delivery Address'), { target: { value: 'Main Street' } });
  expect(screen.getByText('Grand Total')).toBeInTheDocument();
  expect(screen.getAllByText('₨ 8,400')).toHaveLength(3);

  fireEvent.click(screen.getByLabelText('Pickup / Takeaway'));
  expect(screen.queryByLabelText('Delivery Address')).not.toBeInTheDocument();

  const openedWindow = { opener: null };
  const openWhatsApp = jest.spyOn(window, 'open').mockReturnValue(openedWindow);
  fireEvent.click(screen.getByRole('button', { name: 'Place Order via WhatsApp' }));

  if (RESTAURANT_WHATSAPP_NUMBER) {
    const whatsappUrl = new URL(openWhatsApp.mock.calls[0][0]);
    expect(whatsappUrl.href).toContain(`https://wa.me/${RESTAURANT_WHATSAPP_NUMBER}`);
    expect(whatsappUrl.searchParams.get('text')).toContain('Name: Alex Customer');
    expect(whatsappUrl.searchParams.get('text')).toContain(`${item.name}\nQuantity: 2`);
    expect(screen.getByText(/Please press Send in WhatsApp/)).toBeInTheDocument();
  } else {
    expect(screen.getByText(/WhatsApp ordering is not configured yet/)).toBeInTheDocument();
    expect(openWhatsApp).not.toHaveBeenCalled();
  }
  openWhatsApp.mockRestore();
=======
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders learn react link', () => {
  render(<App />);
  const linkElement = screen.getByText(/learn react/i);
  expect(linkElement).toBeInTheDocument();
>>>>>>> 4ad084c4a6366a57d65c57383c6c4bdc426a86a1
});
