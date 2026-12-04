
# 🛍️ E-Commerce Shopper

A responsive e-commerce frontend application built with React. It provides a shopping experience with product browsing, cart management, checkout, user authentication, account management, and order history.

🔴 **Live Demo:** https://ecommerce-shopper-irfan.netlify.app/

💻 **GitHub Repository:** https://github.com/Irfanft12/ecommerce-shopper

---

## ✨ Features

### 🛒 Shopping Experience
- Browse products across Men, Women, and Kids categories.
- View individual product details.
- Select product sizes.
- Add products to the shopping cart.
- Update product quantities and remove items.
- Cart data persists using browser localStorage.

### 💳 Cart & Checkout
- View order summary and subtotal.
- Apply the `SAVE10` promo code for a 10% discount.
- Validate delivery information.
- Save delivery addresses for future orders.
- Edit or clear saved delivery information.
- Display an order confirmation after checkout.

### 🔐 Authentication & Account Management
- User registration and login.
- Duplicate email validation.
- Logout functionality.
- Forgot password and password reset demo.
- Update profile name.
- Change password with current password validation.
- Protected checkout access for logged-in users.

### 📦 Order Management
- View order history.
- Display order number, date, items, quantities, and prices.
- View payment summary and delivery address.

### 📱 Responsive Design
- Responsive layouts for desktop and mobile.
- Mobile navigation menu.
- User-friendly shopping interface.

---

## 🧰 Tech Stack

- **Frontend:** React 18
- **Build Tool:** Vite
- **Routing:** React Router DOM
- **Styling:** CSS3
- **Icons:** React Icons
- **Storage:** Browser localStorage
- **Deployment:** Netlify
- **Version Control:** Git & GitHub

---

## 🚀 Getting Started

Follow these steps to run the project locally.

### Prerequisites

- Node.js
- npm
- Git

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Irfanft12/ecommerce-shopper.git
   ```

2. Navigate to the project directory:

   ```bash
   cd ecommerce-shopper
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal.

### Production Build

To create a production build:

```bash
npm run build
```

---

## 🗂️ Project Structure

```text
ecommerce-shopper/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── footer/
│   │   └── navbar/
│   ├── context/
│   ├── pages/
│   │   └── css/
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## ⚠️ Important Notes

This project is a frontend portfolio demonstration.

- Authentication and user information are stored in browser localStorage.
- Passwords are not encrypted or securely hashed.
- The forgot password feature does not send emails or verify email ownership.
- Orders are demo orders; no real payment gateway or transaction processing is integrated.
- A production application would require a secure backend, database, authentication system, and payment integration.

---

## 👨‍💻 Author

**Irfan Ahmad**

Senior Front-End Developer

- GitHub: https://github.com/Irfanft12
- Live Project: https://ecommerce-shopper-irfan.netlify.app/

---

⭐ If you find this project useful, feel free to explore the repository!
