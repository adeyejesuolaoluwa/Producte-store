import React, { useContext } from 'react'
import products from '../data/products'
import ProductCard from '../components/ProductCard'
import { CartContext } from '../App'
import Trust from '../components/Trust'
import Testimonials from '../components/Testimonials'

export default function Home(){
  const { addToCart } = useContext(CartContext)

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-inner container">
          <div className="hero-media">
            <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000&auto=format&fit=crop&ixlib=rb-4.0.3&s=7" alt="luxury tile" />
          </div>
          <div className="hero-copy">
            <h1>Transform Your Space With Exceptional Tiles.</h1>
            <p>Discover carefully selected tiles designed to bring character, elegance, and lasting beauty to every space.</p>
            <div className="hero-cta">
              <a href="/types" className="btn large">Shop Tiles</a>
              <a href="#collections" className="btn ghost">Explore Collections</a>
            </div>
          </div>
        </div>
      </section>

      <section id="collections" className="featured container">
        <h2>Featured Collections</h2>
        <div className="product-grid">
          {products
            .filter(p => ['marble-luxe','wood-essence','stone-urban'].includes(p.id))
            .map(p=> <ProductCard key={p.id} p={p} onAdd={addToCart} />)}
        </div>
      </section>

      <Trust />

      <Testimonials />
    </div>
  )
}
