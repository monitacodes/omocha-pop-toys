import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router'
import { Container } from 'react-bootstrap'

import { AppNavbar, Landing, Toys, ToyDetails, Cart } from './components'
import { toys as toyData } from './data/toys'

// Owns global state: catalogue and cart, passed down as props.
function App() {
  const [toys, setToys] = useState([])
  // Cart holds toy ids only, no quantities.
  const [cart, setCart] = useState([])

  // Load the catalogue once on mount.
  useEffect(() => {
    setToys(toyData)
  }, [])

  return (
    <>
      <AppNavbar cart={cart} />

      <Container className="mt-3 pb-5">
        <Routes>
          <Route path="/" element={<Landing toys={toys} />} />
          <Route
            path="/toys"
            element={<Toys toys={toys} cart={cart} setCart={setCart} />}
          />
          <Route
            path="/toy/:id"
            element={<ToyDetails toys={toys} cart={cart} setCart={setCart} />}
          />
          <Route
            path="/cart"
            element={<Cart toys={toys} cart={cart} setCart={setCart} />}
          />
        </Routes>
      </Container>
    </>
  )
}

export default App
