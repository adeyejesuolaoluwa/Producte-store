import React, { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Types from './pages/Types'
import Product from './pages/Product'
import FAQ from './pages/FAQ'
import Contact from './pages/Contact'
import Checkout from './pages/Checkout'
import { loadCartFromStorage, saveCartToStorage } from './utils/cart'

export const CartContext = React.createContext()

export default function App() {
  const [cart, setCart] = useState([])

  useEffect(() => {
    setCart(loadCartFromStorage())
  }, [])

  useEffect(() => {
    saveCartToStorage(cart)
  }, [cart])

  const addToCart = (product, qty = 1) => {
    setCart(prev => {
      const existing = prev.find(p => p.id === product.id)
      if (existing) return prev.map(p => p.id === product.id ? { ...p, qty: p.qty + qty } : p)
      return [...prev, { ...product, qty }]
    })
  }

  const updateQty = (id, qty) => setCart(prev => prev.map(p => p.id === id ? { ...p, qty } : p))
  const removeFromCart = id => setCart(prev => prev.filter(p => p.id !== id))
  const clearCart = () => setCart([])

  return (
    <CartContext.Provider value={{ cart, addToCart, updateQty, removeFromCart, clearCart }}>
      <div className="site-root">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/types" element={<Types />} />
            <Route path="/product/:id" element={<Product />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/checkout" element={<Checkout />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </CartContext.Provider>
  )
}
