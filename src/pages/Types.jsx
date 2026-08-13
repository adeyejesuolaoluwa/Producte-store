import React, { useState, useContext } from 'react'
import products from '../data/products'
import ProductCard from '../components/ProductCard'
import { CartContext } from '../App'

import imgPorcelain from '../assets/images/porcelain-tiles.jpg'
import imgMarble from '../assets/images/marble-look-tiles.jpg'
import imgStone from '../assets/images/stone-look-tiles.jpg'
import imgWood from '../assets/images/wood-look-tiles.jpg'
import imgCeramic from '../assets/images/ceramic-tiles.jpg'

const categories = ['Porcelain', 'Marble-Look Tiles', 'Stone-Look Tiles', 'Wood-Look Tiles', 'Ceramic']

export default function Types(){
  const [filter, setFilter] = useState('All')
  const { addToCart } = useContext(CartContext)

  const list = filter==='All' ? products : products.filter(p=>p.category===filter)

  const catImages = {
    'Porcelain': imgPorcelain,
    'Marble-Look Tiles': imgMarble,
    'Stone-Look Tiles': imgStone,
    'Wood-Look Tiles': imgWood,
    'Ceramic': imgCeramic
  }

  return (
    <div className="container types-page">
      <h1>Types of Tiles</h1>
      {/* Large gallery shown when user clicks Shop Tiles */}
      <section className="types-gallery">
        <div className="gallery-grid">
          {products.map(p=> (
            <div key={p.id} className="gallery-item">
              <img src={p.images[0]} alt={p.name} />
              <div className="gi-caption">{p.name}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="category-grid">
        {categories.map(c=> (
          <button key={c} className={`cat-box ${filter===c? 'active':''}`} onClick={()=>setFilter(c)}>
            <div className="cat-media" style={{backgroundImage:`url(${catImages[c]})`}} />
            <div className="cat-label">{c}</div>
          </button>
        ))}
        <button className={`cat-box ${filter==='All'? 'active':''}`} onClick={()=>setFilter('All')}>
          <div className="cat-media" style={{background:'#f5f4f2',display:'flex',alignItems:'center',justifyContent:'center'}}>
            <strong>All</strong>
          </div>
          <div className="cat-label">All Tiles</div>
        </button>
      </div>

      <div className="filters" style={{marginTop:'1rem'}}>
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
