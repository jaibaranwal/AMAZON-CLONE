import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ProductCard from '../components/ProductCard'
import products from '../data/products'

function Deals() {
  const [deals] = useState(() =>
    [...products].sort(() => Math.random() - 0.5).slice(0, 8)
  )

  return (
    <div className='bg-[#eaeded] min-h-screen flex flex-col'>
      <Navbar />

      <div className='flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6'>
        <h1 className='text-3xl sm:text-4xl font-bold mb-8'>Today&apos;s Deals</h1>

        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
          {deals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default Deals
