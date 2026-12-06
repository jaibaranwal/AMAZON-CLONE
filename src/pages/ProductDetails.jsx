import { Link, useNavigate, useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import products from '../data/products'
import { useCart } from '../context/hooks'

function ProductDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()

  const product = products.find((item) => item.id === Number(id))

  if (!product) {
    return (
      <div className='bg-[#eaeded] min-h-screen flex flex-col'>
        <Navbar />
        <div className='flex-1 flex flex-col items-center justify-center p-6 text-center'>
          <h1 className='text-3xl sm:text-4xl font-bold text-gray-800'>
            Product Not Found
          </h1>
          <Link
            to='/'
            className='mt-6 bg-yellow-400 hover:bg-yellow-500 px-6 py-3 rounded-full font-semibold duration-300'
          >
            Back to Home
          </Link>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className='bg-white min-h-screen flex flex-col'>
      <Navbar />

      <div className='flex-1 max-w-[1600px] w-full mx-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-8'>
        <div className='lg:col-span-5 flex justify-center items-start'>
          <div className='w-full max-w-[500px] border p-4 sm:p-6 lg:sticky lg:top-24'>
            <img
              src={product.image}
              alt={product.name}
              className='w-full h-[280px] sm:h-[400px] lg:h-[500px] object-contain'
              referrerPolicy='no-referrer'
            />
          </div>
        </div>

        <div className='lg:col-span-4'>
          <h1 className='text-2xl sm:text-3xl font-medium leading-9 sm:leading-10'>
            {product.name}
          </h1>

          <div className='flex items-center gap-2 mt-3 text-yellow-500'>
            {'⭐'.repeat(product.rating)}
            <span className='text-blue-600 text-sm'>12,540 ratings</span>
          </div>

          <hr className='my-4' />

          <div className='space-y-4'>
            <p className='text-red-600 text-sm'>Limited time deal</p>

            <div className='flex items-end gap-3'>
              <h2 className='text-3xl sm:text-4xl font-light'>₹{product.price}</h2>
              <p className='line-through text-gray-500'>₹{product.price + 5000}</p>
            </div>

            <p className='text-sm text-gray-600'>Inclusive of all taxes</p>

            <p className='text-lg text-green-700 font-medium'>In Stock</p>

            <div className='space-y-2 text-sm text-gray-700'>
              <p>✅ Free Delivery</p>
              <p>✅ Cash on Delivery Available</p>
              <p>✅ 7 Days Replacement</p>
              <p>✅ Amazon Delivered</p>
            </div>
          </div>
        </div>

        <div className='lg:col-span-3'>
          <div className='border rounded-lg p-6 lg:sticky lg:top-24'>
            <h2 className='text-3xl sm:text-4xl font-light'>₹{product.price}</h2>

            <p className='text-sm mt-2'>FREE delivery Tomorrow</p>

            <p className='text-green-700 text-lg mt-4'>In Stock</p>

            <button
              type='button'
              onClick={() => addToCart(product)}
              className='w-full mt-6 bg-yellow-400 hover:bg-yellow-500 py-3 rounded-full text-sm font-semibold cursor-pointer duration-300'
            >
              Add to Cart
            </button>

            <button
              type='button'
              onClick={() => {
                addToCart(product)
                navigate('/checkout')
              }}
              className='w-full mt-4 bg-orange-400 hover:bg-orange-500 py-3 rounded-full text-sm font-semibold cursor-pointer duration-300'
            >
              Buy Now
            </button>

            <div className='mt-6 text-sm text-gray-600 space-y-2'>
              <p>Ships from Amazon</p>
              <p>Sold by RetailNet</p>
              <p>Secure transaction</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default ProductDetails
