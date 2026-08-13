import React from 'react'

const reviews = [
  {name:'Amelia R.', text:'The tiles transformed our kitchen — exquisite finish and perfect service.', rating:5},
  {name:'Liam K.', text:'Fast delivery and helpful advice from the team. Highly recommended.', rating:5},
  {name:'Sofia M.', text:'Quality exceeded expectations. The visualizer helped us choose with confidence.', rating:4}
]

export default function Testimonials(){
  return (
    <section className="testimonials container">
      <h2>What Our Customers Say</h2>
      <div className="test-grid">
        {reviews.map((r,i)=> (
          <blockquote key={i} className="test-card">
            <p>“{r.text}”</p>
            <footer>
              <strong>{r.name}</strong>
              <span className="stars">{Array.from({length:r.rating}).map((_,i)=> '★').join('')}</span>
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  )
}
