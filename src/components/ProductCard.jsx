import React from 'react'
import { Link } from 'react-router-dom'

export default function ProductCard({p, onAdd}){
  return (
    <article className="product-card">
      <div className="product-media">
        <img src={p.images[0]} alt={p.name} />
      </div>
      <div className="product-body">
        <div className="meta">{p.category}</div>
        <h3>{p.name}</h3>
        <p className="desc">{p.description}</p>
        <div className="card-footer">
          <div className="price">${p.price.toFixed(2)}</div>
          <div className="actions">
            <button className="btn ghost" onClick={()=>onAdd(p)}>Add to Cart</button>
            <Link to={`/product/${p.id}`} className="btn">View Details</Link>
          </div>
        </div>
      </div>
    </article>
  )
}
