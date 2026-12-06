import { Link, Route, Routes } from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Cart from './pages/Cart'
import ProductDetails from './pages/ProductDetails'
import Deals from './pages/Deals'
import Category from './pages/Category'
import Prime from './pages/Prime'
import Orders from './pages/Orders'
import Login from './pages/Login'
import Checkout from './pages/Checkout'
import Success from './pages/Success'
import Support from './pages/Support'

function NotFound() {
  return (
    <div className='bg-[#eaeded] min-h-screen flex flex-col'>
      <Navbar />
      <div className='flex-1 flex flex-col items-center justify-center p-6 text-center'>
        <h1 className='text-4xl font-bold text-gray-800'>Page Not Found</h1>
        <p className='mt-3 text-gray-600'>
          The page you are looking for does not exist.
        </p>
        <Link
          to='/'
          className='mt-6 bg-yellow-400 hover:bg-yellow-500 px-6 py-3 rounded-full font-semibold duration-300'
        >
          Go to Homepage
        </Link>
      </div>
      <Footer />
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/cart' element={<Cart />} />
      <Route path='/product/:id' element={<ProductDetails />} />
      <Route path='/deals' element={<Deals />} />
      <Route path='/category/:name' element={<Category />} />
      <Route path='/prime' element={<Prime />} />
      <Route path='/orders' element={<Orders />} />
      <Route path='/login' element={<Login />} />
      <Route path='/support' element={<Support />} />
      <Route path='/checkout' element={<Checkout />} />
      <Route path='/success' element={<Success />} />
      <Route path='*' element={<NotFound />} />
    </Routes>
  )
}

export default App
