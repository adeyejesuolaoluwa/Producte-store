import React, { useState, useContext } from 'react'
import products from '../data/products'
import ProductCard from '../components/ProductCard'
import { CartContext } from '../App'

const categories = [...new Set(products.map(p=>p.category))]

export default function Types(){
  const [filter, setFilter] = useState('All')
  const { addToCart } = useContext(CartContext)

  const list = filter==='All' ? products : products.filter(p=>p.category===filter)

  return (
    <div className="container types-page">
      <h1>Types of Tiles</h1>
      <div className="filters">
        <select onChange={e=>setFilter(e.target.value)} value={filter}>
          <option>All</option>
          {categories.map(c=> <option key={c}>{c}</option>)}
        </select>
      </div>
      <div className="product-grid">
        {list.map(p=> <ProductCard key={p.id} p={p} onAdd={addToCart} />)}
      </div>
    </div>
  )
}
