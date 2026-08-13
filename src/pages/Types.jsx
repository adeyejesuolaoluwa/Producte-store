import React, { useState, useContext } from 'react'
import products from '../data/products'
import ProductCard from '../components/ProductCard'
import { CartContext } from '../App'

const CATEGORY_DEFS = [
  { key: 'Porcelain', title: 'Porcelain Tiles', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop' },
  { key: 'Ceramic Tiles', title: 'Ceramic Tiles', img: 'https://images.unsplash.com/photo-1581579182230-6f98b9e2b5a8?q=80&w=1600&auto=format&fit=crop' },
  { key: 'Marble-Look Tiles', title: 'Marble-Look Tiles', img: 'https://images.unsplash.com/photo-1586201375761-83865001e4b8?q=80&w=1600&auto=format&fit=crop' },
  { key: 'Stone-Look Tiles', title: 'Stone-Look Tiles', img: 'https://images.unsplash.com/photo-1549187774-b4e9b0445b85?q=80&w=1600&auto=format&fit=crop' },
  { key: 'Wood-Look Tiles', title: 'Wood-Look Tiles', img: 'https://images.unsplash.com/photo-1505691723518-36a0b6b9b4c3?q=80&w=1600&auto=format&fit=crop' }
]

export default function Types(){
  const [filter, setFilter] = useState('All')
  const { addToCart } = useContext(CartContext)

  const list = filter==='All' ? products : products.filter(p=>p.category===filter)

  return (
    <div className="container types-page">
      <h1>Types of Tiles</h1>

      <div className="category-grid">
        {CATEGORY_DEFS.map(cat=> (
          <button key={cat.key} className={`category-card ${filter===cat.key? 'active':''}`} onClick={()=>setFilter(cat.key)}>
            <div className="cat-media" style={{backgroundImage:`url(${cat.img})`}} />
            <div className="cat-body">
              <h3>{cat.title}</h3>
              <div className="cat-action">Explore</div>
            </div>
          </button>
        ))}
        <button className={`category-card ${filter==='All'? 'active':''}`} onClick={()=>setFilter('All')}>
          <div className="cat-media" style={{background:'#f4f2ef', display:'flex', alignItems:'center', justifyContent:'center'}}><strong>All</strong></div>
          <div className="cat-body"><h3>All Tiles</h3><div className="cat-action">Browse</div></div>
        </button>
      </div>

      <div className="product-grid">
        {list.map(p=> <ProductCard key={p.id} p={p} onAdd={addToCart} />)}
      </div>
    </div>
  )
}
