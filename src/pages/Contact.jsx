import React from 'react'

export default function Contact(){
  return (
    <div className="container contact-page">
      <h1>Contact Us</h1>
      <div className="contact-grid">
        <form className="contact-form" onSubmit={(e)=>{e.preventDefault(); alert('Message sent (demo)')}}>
          <label>Name<input required /></label>
          <label>Email<input type="email" required /></label>
          <label>Phone<input /></label>
          <label>Message<textarea required /></label>
          <button className="btn">Send Message</button>
        </form>
        <div className="contact-info">
          <h3>Visit our showroom</h3>
          <p>123 Design Avenue<br/>City, Country</p>
          <p>Opening hours: Mon-Fri 9:00–18:00</p>
        </div>
      </div>
    </div>
  )
}
