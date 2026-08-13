import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CartContext } from '../App'

export default function Header(){
  const { cart } = useContext(CartContext)
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="brand" onClick={()=>navigate('/')}>Premium Tile</div>
        <nav className={`nav ${open? 'open':''}`}>
          <Link to="/">Home</Link>
          <Link to="/types">Types of Tiles</Link>
          <Link to="/faq">FAQ</Link>
          <Link to="/checkout">Payment</Link>
          <Link to="/contact">Contact</Link>
        </nav>
        <div className="header-actions">
          <button className="icon-btn">🔍</button>
          <button className="icon-btn" onClick={()=>navigate('/checkout')}>🛒<span className="cart-count">{cart.reduce((s,i)=>s+i.qty,0)}</span></button>
          <button className="hamburger" onClick={()=>setOpen(o=>!o)}>☰</button>
        </div>
      </div>
    </header>
  )
}
