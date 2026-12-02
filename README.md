# 🍽️ Luxury Restaurant Template

A premium fine-dining restaurant website template built with **React**, **Tailwind CSS**, and **Framer Motion**.

Inspired by luxury hotel experiences and Awwwards-winning restaurant websites, this template focuses on elegant UI, smooth animations, responsive layouts, and reusable architecture.

---

## ✨ Features

* Luxury dark theme
* Responsive design
* Smooth Framer Motion animations
* Modular component architecture
* Reusable sections
* Data-driven content structure
* Premium typography and spacing
* Mobile-friendly navigation
* Elegant cards and hover effects

---

## 🛠 Tech Stack

* React
* Tailwind CSS
* Framer Motion
* JavaScript

---

## 📂 Project Structure

```bash
src
│
├── components
├── sections
├── data
├── assets
└── App.js
```

---

## 🚀 Getting Started

### Clone Repository

```bash
git clone https://github.com/your-username/luxury-restaurant-template.git
```

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm start
```

Open:

```bash
http://localhost:3000
```

---

## 🎨 Design Inspiration

* Fine Dining Experiences
* Premium Hotels
* Luxury Restaurant Websites
* Awwwards UI Inspiration

---

## 📱 Responsive

The template is fully responsive and optimized for:

* Desktop
* Tablet
* Mobile Devices

<<<<<<< HEAD
## 🛒 WhatsApp Ordering

The menu and signature dish cards support a persistent shopping cart, quantity
controls, checkout, and pre-filled WhatsApp order messages. The cart is saved in
the browser's local storage. Customers must press **Send** in WhatsApp to submit
an order; opening WhatsApp does not place the order.

### Configure restaurant ordering

Set `REACT_APP_RESTAURANT_WHATSAPP_NUMBER` in a local `.env.local` file (or in
the deployment environment) to the restaurant's real international phone number
using digits only, without `+`, spaces, or dashes. For example, use the number
assigned to the restaurant, not a sample number. Restart the development server
after changing the environment variable. WhatsApp ordering/contact links remain
disabled until a number is configured.

Change `DELIVERY_CHARGE` in `src/config/restaurant.js` to configure the delivery
fee. It is applied only to home delivery; pickup is always free. The default is
zero until the restaurant sets its actual charge. Existing menu prices are used
directly as the source for cart and order totals.

### Test the order journey

1. Configure the WhatsApp number and delivery charge, then run `npm start`.
2. Add dishes from the signature section and menu; use the navigation cart
   button to adjust quantities, remove dishes, and inspect totals.
3. Continue to checkout, test required fields and contact-number validation,
   and switch between delivery and pickup to compare fees.
4. Submit a complete order. WhatsApp opens with the cart and customer details
   in the message; press **Send** in WhatsApp to submit it.

=======
>>>>>>> 4ad084c4a6366a57d65c57383c6c4bdc426a86a1
---

## 🎯 Purpose

This project serves as **Template #01** for a scalable restaurant website collection and can easily be customized for different brands by changing colors, images, and data.

---

## 📄 License

This project is intended for portfolio and client work purposes.
