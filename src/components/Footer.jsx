import React from 'react'

export default function Footer(){
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <h4>Store</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/types">Types of Tiles</a></li>
            <li><a href="/">Featured Collections</a></li>
          </ul>
        </div>
        <div>
          <h4>Help</h4>
          <ul>
            <li><a href="/faq">FAQ</a></li>
            <li><a href="/checkout">Payment</a></li>
            <li><a href="/">Delivery</a></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <p>hello@premiumtile.example</p>
          <p>+1 555 123 4567</p>
        </div>
        <div>
          <h4>Social</h4>
          <p>Instagram · Facebook · Pinterest</p>
        </div>
      </div>
      <div className="footer-bottom">© {new Date().getFullYear()} Premium Tile Store. All rights reserved.</div>
    </footer>
  )
}
