import React from 'react'
import Navbar from './component/Navbar'
import Home from './component/Home'
import { BrowserRouter as Router,Routes, Route } from 'react-router-dom'
import Cart from './component/Cart'
function App() {
  return (
    <div>
      <Router>
        <Navbar/>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </Router>
     
     
    </div>
  )
}

export default App
