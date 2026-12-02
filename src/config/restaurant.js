export const RESTAURANT_WHATSAPP_NUMBER = (
  process.env.REACT_APP_RESTAURANT_WHATSAPP_NUMBER || '+923291621998'
).replace(/\D/g, '');

export const RESTAURANT_CONTACT_PHONE = RESTAURANT_WHATSAPP_NUMBER
  ? `+${RESTAURANT_WHATSAPP_NUMBER}`
  : 'Contact number not configured';

export const DELIVERY_CHARGE = 0;
export const CURRENCY_SYMBOL = '₨';
