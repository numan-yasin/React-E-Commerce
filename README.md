# 🛍️ AURA CLOTHING - Premium E-Commerce Store

A modern, high-end clothing E-Commerce web application built using **React 19**, **Vite**, **Bootstrap 5**, and **Redux Toolkit**. The application fetches products dynamically from the Fake Store API, showcases exclusive discounted items, manages cart state globally, and features a secure routing authentication guard.

---

## ✨ Features

- **🛡️ Authentication Guards**: Cart and product pages are protected. Unauthenticated users are redirected to a sleek, modern login portal.
- **💾 Session Persistence**: Auth states and cart items are stored in `localStorage` to preserve user sessions on page reload.
- **📦 Global State Management**: Powered by **Redux Toolkit** for unified management of products, cart items, and user sessions.
- **🏷️ Flash Sale Engine**: An **On Sale** section filtering garments with a dynamic **20% discount** applied and correctly calculated directly in the checkout cart.
- **🛒 Dynamic Cart & Checkout**: Interactive sidebar checkout panel in **Order Summary** with subtotal calculations, shipping promotions (Free shipping on orders above $100), and sales tax estimation.
- **🧾 Receipt Generator**: Order validation creates an immediate physical-style receipt containing a unique order number (`AURA-XXXXXX`) and clears the checkout cart state automatically.
- **💎 Luxury Styling**: High-contrast modern typography (using Google Fonts Outfit), custom scrollbars, hovering zoom effects, and layout animations.

---

## 🛠️ Tech Stack

- **Core**: React 19 (Hooks, Context, state)
- **State Management**: Redux Toolkit & React-Redux
- **Routing**: React Router DOM (v7)
- **Styling**: Bootstrap 5 + Vanilla CSS (for custom glassmorphism and transitions)
- **API**: Fake Store API (Garment filtering)
- **Bundler**: Vite

---

## 🚀 Installation & Setup

1. **Clone the Repository**
   ```bash
   git clone https://github.com/numan-yasin/React-E-Commerce.git
   cd React-E-Commerce
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start the Development Server**
   ```bash
   npm run dev
   ```

4. **Build for Production**
   ```bash
   npm run build
   ```

---

## 📸 Project Architecture

```
src/
├── Components/
│   ├── Login.jsx & Login.css          # Auth panel
│   ├── Navbar.jsx & Navbar.css        # Responsive navigation & cart badge
│   ├── Shop.jsx & Shop.css            # Clothing catalog & details modal
│   ├── OnSale.jsx & OnSale.css        # Discounted product line
│   └── OrderSummary.jsx & .css        # Checkout, Cart management, & Receipt card
├── store/
│   ├── store.js                       # Redux store config
│   ├── authSlice.js                   # Login state slice
│   ├── cartSlice.js                   # Cart management slice
│   └── productSlice.js                # API product fetch slice
├── App.jsx & App.css                  # Routing & layout configuration
├── index.css                          # Custom typography & global designs
└── main.jsx                           # Application bootstrap
```
