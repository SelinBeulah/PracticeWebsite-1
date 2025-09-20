import React from 'react'
import { Route, Routes } from 'react-router-dom'
// import Hero from './Components/Hero'
import Card from './Components/Card'
import Parent from './Components/Parent'



const App = () => {
  return (
   <>
   <Routes>
    <Route path='/' element={<Parent/>}/>
    <Route path='/card' element={<Card/>}/>
   </Routes>
   </>
  )
}

export default App