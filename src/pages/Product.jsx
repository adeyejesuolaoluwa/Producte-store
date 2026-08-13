import React, { useContext } from 'react'
import { useParams } from 'react-router-dom'
import products from '../data/products'
import Visualizer from '../components/Visualizer'
import { CartContext } from '../App'

export default function Product(){
  const { id } = useParams()
  const product = products.find(p=>p.id===id)
  const { addToCart } = useContext(CartContext)

  if(!product) return <div className="container"><h2>Product not found</h2></div>

  return (
    <div className="container product-page">
      <div className="product-grid">
        <div className="gallery">
          {product.images.map((src,i)=> <img key={i} src={src} alt="" />)}
        </div>
        <div className="details">
          <h1>{product.name}</h1>
          <div className="meta">{product.category} · {product.material} · {product.finish}</div>
          <div className="price">${product.price.toFixed(2)}</div>
          <p>{product.description}</p>
          <div className="specs">
            <div><strong>Sizes:</strong> {product.sizes.join(', ')}</div>
            <div><strong>Colours:</strong> {product.colors.join(', ')}</div>
            <div><strong>Recommended:</strong> Floors & Walls</div>
          </div>
          <div className="product-actions">
            <button className="btn" onClick={()=>addToCart(product,1)}>Add to Cart</button>
            <button className="btn ghost">Buy Now</button>
          </div>
        </div>
      </div>

      <Visualizer tile={product} />

      <section className="also-like">
        <h3>You May Also Like</h3>
        <div className="also-grid">
          {products.filter(p=>p.id!==product.id).slice(0,3).map(p=> (
            <div key={p.id} className="like-card">
              <img src={p.images[0]} alt="" />
              <div>{p.name}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
