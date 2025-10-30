import React from 'react'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Home from './Pages/Home';
import NotFound from './Pages/NotFound';
import Success from './Pages/Success';
import { CartProvider } from './context/CartContext';
import Cart from './Components/Cart';
import './App.css'

const App = () => {
  return (
    <>
      <CartProvider>
        <Router>
          <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/success' element={<Success/>}/>
            <Route path='*' element={<NotFound/>}/>
          </Routes>
          <Toaster/>
          <Cart />
        </Router>
      </CartProvider>
    </>
  )
}

export default App