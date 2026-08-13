import React, { useContext } from 'react'
import { CartContext } from '../App'
import { Link } from 'react-router-dom'

export default function Cart(){
  const { cart, updateQty, removeFromCart } = useContext(CartContext)
  const subtotal = cart.reduce((s,i)=>s + i.price * i.qty, 0)

  return (
    <aside className="cart-panel">
      <h4>Your Cart</h4>
      {cart.length===0 ? <p className="muted">Cart is empty.</p> : (
        <ul>
          {cart.map(item=> (
            <li key={item.id} className="cart-item">
              <img src={item.images?.[0]} alt="" />
              <div className="ci-body">
                <div className="ci-name">{item.name}</div>
                <div className="ci-controls">
                  <button onClick={()=>updateQty(item.id, Math.max(1, item.qty-1))}>-</button>
                  <span>{item.qty}</span>
                  <button onClick={()=>updateQty(item.id, item.qty+1)}>+</button>
                </div>
              </div>
              <div className="ci-price">${(item.price*item.qty).toFixed(2)}</div>
              <button className="ci-remove" onClick={()=>removeFromCart(item.id)}>✕</button>
            </li>
          ))}
        </ul>
      )}
      <div className="cart-summary">
        <div>Subtotal</div>
        <div className="price">${subtotal.toFixed(2)}</div>
      </div>
      <Link to="/checkout" className="btn block">Proceed to Checkout</Link>
    </aside>
  )
}
