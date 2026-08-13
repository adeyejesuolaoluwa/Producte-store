import React from 'react'

const faqs = [
  {q:'Which tile is best for bathrooms?', a:'Porcelain or glazed tiles with a non-slip finish are ideal for bathrooms.'},
  {q:'Which tiles are suitable for floors?', a:'Porcelain and stone-look tiles are highly durable for floors.'},
  {q:'What tile sizes are available?', a:'We offer a range including 20x120, 60x60, 80x80 and custom sizes.'},
  {q:'Are the tiles waterproof?', a:'Tiles themselves are water-resistant; grout and installation determine overall waterproofing.'},
  {q:'How do I calculate how many tiles I need?', a:'Measure the area in square meters and divide by the tile area; add 10% for waste.'}
]

export default function FAQ(){
  return (
    <div className="container faq-page">
      <h1>Frequently Asked Questions</h1>
      <div className="accordion">
        {faqs.map((f,i)=> (
          <details key={i}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  )
}
