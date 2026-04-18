# ShopSphere 🛍️

ShopSphere is a feature-rich, high-performance E-Commerce frontend application designed with a **Neubrutalism** aesthetic. It provides a seamless product exploration experience with fully-fledged cart functionality and dynamic filtering.

## 🌟 Features

- **Authentication Simulation**: Mock login page with automatic redirect and user session persistence.
- **Dynamic Product Listing**: View a grid of products fetched dynamically from a backend API, complete with "stagger-in" animations and loading skeletons.
- **Search & Filtering**: 
  - Real-time intelligent search with input debouncing.
  - Category-based dropdown filtering.
- **Product Details Page**: Dedicated view showing extensive details including high-quality imagery, interactive star ratings, description, and price (localized in INR, ₹).
- **Cart Management**: 
  - Add/remove items with a single click.
  - Increment/decrement quantities.
  - Persistent shopping cart backed by `localStorage` (your cart survives page reloads).
  - Computed live summary (Subtotal, Shipping, Total).
- **Neubrutalist UI**: Bold, energetic design leveraging thick black borders, hard box shadows, high-contrast vivid colors, and chunky typography. 

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/) via [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Routing**: [React Router v7](https://reactrouter.com/)
- **State Management**: React Context API (`AuthContext`, `CartContext`)
- **API**: [Fake Store API](https://fakestoreapi.com/)

## 🎨 Design System: Neubrutalism

This project avoids generic minimal designs in favor of **Neubrutalism**—a trendy, vibrant UI approach:
- **Colors**: Uses a curated palette including Sunny Yellow (`#facc15`), Hot Pink (`#ec4899`), Electric Blue (`#3b82f6`), and Mint (`#34d399`).
- **Typography**: Inter font with heavy/black font-weights and strict uppercase usage for headings.
- **Shadows & Borders**: `shadow-brutal` (hard 4px/8px offsets) & `border-brutal-2` (thick standard outlines).

## 🗂️ Project Structure

```text
/src
 ├── components        # Reusable UI elements (Navbar, ProductCard, ErrorMessage, etc.)
 ├── context           # Global state providers (AuthContext.jsx, CartContext.jsx)
 ├── pages             # Route-level components (LoginPage, ProductListPage, etc.)
 ├── services          # API handlers and fetch wrappers (api.js)
 ├── utils             # Helper functions (debounce, localStorage, truncate)
 ├── App.jsx           # Main application shell with Router and Providers
 ├── index.css         # Global styles, variables, and Neubrutalist animation keys
 └── main.jsx          # React entry point
```

## 🚀 Getting Started

Follow these steps to set up the project locally on your machine.

### Prerequisites

- Node.js (v18 or higher)
- npm (Node Package Manager)

### Installation Checkout

1. **Clone or Navigate to the directory**
   Open your terminal and make sure you're in the `e-commerce` directory:
   ```bash
   cd e-commerce
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start the Development Server**
   ```bash
   npm run dev
   ```

4. **View the Application**
   Open your browser and navigate to the address shown in your terminal (typically `http://localhost:5173/`).

## ⚠️ Notes

- **Login Flow**: The login flow is meant to mock a real-world application. Any valid string input into the username and password fields will grant you access.
- **Currencies**: All numbers processed from the API are dynamically transformed to Indian Rupees (INR/₹) internally using a fixed ~₹83 scaling factor.
- **Checkout**: The checkout button is an interaction demo and will currently alert when pressed.

---
*Architected and developed with ❤️.*
