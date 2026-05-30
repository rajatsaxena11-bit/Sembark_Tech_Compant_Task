import './App.css'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import { CartProvider } from './context/CartContext'

function App() {

  return (
    <>
    <CartProvider>
      <BrowserRouter>
      <Navbar/>
         <Routes>
           <Route exact path = "/" element={<Home/>}/>
           <Route exact path="/product/:id/details" element={<ProductDetails/>}/>
           <Route exact path="/cart" element={<Cart/>}/>
         </Routes>
      </BrowserRouter>
      </CartProvider>
    </>
  )
}

export default App
