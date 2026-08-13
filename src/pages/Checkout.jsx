import React, { useContext, useState } from 'react'
import { CartContext } from '../App'

export default function Checkout(){
  const { cart, clearCart } = useContext(CartContext)
  const [form, setForm] = useState({name:'',email:'',phone:'',address:'',city:'',postal:''})
  const subtotal = cart.reduce((s,i)=>s + i.price * i.qty, 0)
  const shipping = subtotal > 200 ? 0 : 25

  const placeOrder = (e) => {
    e.preventDefault()
    alert('Order placed (demo). Thank you!')
    clearCart()
  }

  return (
    <div className="container checkout-page">
      <div className="checkout-top">
        <h1>Checkout</h1>
        <div className="secure-note">🔒 Secure checkout — demo payment. Your data stays local in this demo.</div>
      </div>
      <form className="checkout-grid" onSubmit={placeOrder}>
        <div className="checkout-left">
          <label>Full name<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required /></label>
          <label>Email<input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required /></label>
          <label>Phone<input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} /></label>
          <label>Address<input value={form.address} onChange={e=>setForm({...form,address:e.target.value})} required /></label>
          <label>City<input value={form.city} onChange={e=>setForm({...form,city:e.target.value})} required /></label>
          <label>Postal code<input value={form.postal} onChange={e=>setForm({...form,postal:e.target.value})} required /></label>
        </div>
        <aside className="checkout-right">
          <h3>Order Summary</h3>
          <ul className="summary-list">
            {cart.map(item=> (
              <li key={item.id}>{item.qty} × {item.name} <span>${(item.price*item.qty).toFixed(2)}</span></li>
            ))}
          </ul>
          <div className="summary-row"><span>Subtotal</span><strong>${subtotal.toFixed(2)}</strong></div>
          <div className="summary-row"><span>Shipping</span><strong>${shipping.toFixed(2)}</strong></div>
          <div className="summary-row total"><span>Total</span><strong>${(subtotal+shipping).toFixed(2)}</strong></div>
          <button className="btn block" type="submit">Place Order (Demo)</button>
        </aside>
      </form>
      <section className="policies container">
        <h3>Shipping & Returns</h3>
        <p className="muted">Standard delivery: 3–7 business days. We offer a 14-day returns policy on unused tiles. For bulk orders, please contact our support for lead times.</p>
      </section>
    </div>
  )
}
