import { Link, useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ProductCard from '../components/ProductCard'
import products from '../data/products'

function Category() {
  const { name } = useParams()

  const filteredProducts = products.filter(
    (item) => item.category.toLowerCase() === name?.toLowerCase()
  )

  return (
    <div className='bg-[#eaeded] min-h-screen flex flex-col'>
      <Navbar />

      <div className='flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6'>
        <h1 className='text-3xl sm:text-5xl font-bold mb-8 sm:mb-10'>{name}</h1>

        {filteredProducts.length > 0 ? (
          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8'>
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className='bg-white p-10 rounded-2xl shadow-md text-center'>
            <h2 className='text-2xl sm:text-3xl font-bold text-gray-700'>
              No products found in &quot;{name}&quot;
            </h2>
            <Link
              to='/'
              className='inline-block mt-6 bg-yellow-400 hover:bg-yellow-500 px-6 py-3 rounded-full font-semibold duration-300'
            >
              Browse All Products
            </Link>
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}

export default Category
