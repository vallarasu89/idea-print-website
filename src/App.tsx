import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { CartDrawer } from './components/layout/CartDrawer';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CustomPrintingPage } from './pages/CustomPrintingPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { LoginPage } from './pages/LoginPage';
import { AccountPage } from './pages/AccountPage';
import { AboutPage, ContactPage, ServicesPage, TrackOrderPage } from './pages/InfoPages';

const StorefrontLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="min-h-screen flex flex-col bg-white">
    <Navbar />
    <CartDrawer />
    <main className="flex-1">{children}</main>
    <Footer />
  </div>
);

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StorefrontLayout><HomePage /></StorefrontLayout>} />
        <Route path="/products" element={<StorefrontLayout><ProductsPage /></StorefrontLayout>} />
        <Route path="/products/:slug" element={<StorefrontLayout><ProductDetailPage /></StorefrontLayout>} />
        <Route path="/categories" element={<StorefrontLayout><CategoriesPage /></StorefrontLayout>} />
        <Route path="/custom-printing" element={<StorefrontLayout><CustomPrintingPage /></StorefrontLayout>} />
        <Route path="/services" element={<StorefrontLayout><ServicesPage /></StorefrontLayout>} />
        <Route path="/about" element={<StorefrontLayout><AboutPage /></StorefrontLayout>} />
        <Route path="/contact" element={<StorefrontLayout><ContactPage /></StorefrontLayout>} />
        <Route path="/track-order" element={<StorefrontLayout><TrackOrderPage /></StorefrontLayout>} />
        <Route path="/cart" element={<StorefrontLayout><CartPage /></StorefrontLayout>} />
        <Route path="/checkout" element={<StorefrontLayout><CheckoutPage /></StorefrontLayout>} />
        <Route path="/login" element={<StorefrontLayout><LoginPage /></StorefrontLayout>} />
        <Route path="/account" element={<StorefrontLayout><AccountPage /></StorefrontLayout>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
