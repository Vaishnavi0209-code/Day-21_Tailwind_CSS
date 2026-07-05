import React from 'react'
import Score from './Score'

function App() {
  return (
    <>
    <div className='grid grid-cols-3'>
    
    <Score team="Team A"/>
    <Score team="Team B"/>
    <Score team="Team C"/>
    </div>
    </>
  )
}

export default App