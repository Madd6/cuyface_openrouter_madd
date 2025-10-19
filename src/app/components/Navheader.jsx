import React from 'react'

function Navheader() {
  return (
    <header className='text-center'>
      <h1 className='text-4xl font-extrabold bg-gradient-to-r from-cyan-300 via-yellow-400 to-indigo-500 text-transparent bg-clip-text shadow-lg inline-block ' 
      style={{filter: 'drop-shadow(0 0 10px rgba(50, 0, 120, 0.7))'}}
      >CUYFACE | Predict YOUR FACE</h1>
      <p>Ramal berdasarkan foto selfie kalian</p>
    </header>
  )
}

export default Navheader
