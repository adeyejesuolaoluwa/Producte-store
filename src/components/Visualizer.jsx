import React, { useState } from 'react'

const roomMocks = [
  { id: 'living', name: 'Living Room', img: 'https://images.unsplash.com/photo-1505691723518-36a0b6b9b4c3?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=5' },
  { id: 'bath', name: 'Bathroom', img: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=6' }
]

export default function Visualizer({tile}){
  const [room, setRoom] = useState(roomMocks[0])

  return (
    <section className="visualizer">
      <h4>Visualize This Tile</h4>
      <div className="viz-controls">
        {roomMocks.map(r=> (
          <button key={r.id} className={r.id===room.id? 'active':''} onClick={()=>setRoom(r)}>{r.name}</button>
        ))}
      </div>
      <div className="viz-canvas" style={{backgroundImage:`url(${room.img})`}}>
        <div className="floor-overlay" style={{backgroundImage:`url(${tile?.images?.[0] || ''})`}} />
      </div>
    </section>
  )
}
