import React from 'react'

export default function Trust(){
  const items = [
    {title:'Premium Tile Collections', desc:'Curated designs selected for quality and longevity.'},
    {title:'Quality Materials', desc:'Sourced from trusted manufacturers with strict QC.'},
    {title:'Reliable Delivery', desc:'Tracked shipping and professional handling.'},
    {title:'Expert Support', desc:'Design and installation advice from professionals.'},
    {title:'Secure Checkout', desc:'Demo checkout with clear security indicators.'},
    {title:'Carefully Selected Designs', desc:'Timeless palettes and architectural sensibility.'}
  ]

  return (
    <section className="trust container">
      <h2>Why Choose Premium Tile</h2>
      <div className="trust-grid">
        {items.map((it,idx)=> (
          <div key={idx} className="trust-item">
            <div className="trust-icon">✓</div>
            <div>
              <strong>{it.title}</strong>
              <p className="muted">{it.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
