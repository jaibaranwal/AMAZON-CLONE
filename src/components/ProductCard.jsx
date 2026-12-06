import { Link } from 'react-router-dom'
import { FaHeart } from 'react-icons/fa'
import { useCart } from '../context/hooks'

function ProductCard({ product }) {
  const { addToCart, cart } = useCart()

  const alreadyAdded = cart.find((item) => item.id === product.id)

  return (
    <div className='bg-white border border-gray-200 hover:shadow-lg duration-300 flex flex-col relative min-h-[420px]'>
      <div className='absolute top-2 right-2 text-gray-400 hover:text-red-500 cursor-pointer z-10'>
        <FaHeart />
      </div>

      <div className='absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-sm z-10'>
        30% OFF
      </div>

      <Link to={`/product/${product.id}`} className='flex flex-col flex-1'>
        <div className='h-[220px] flex items-center justify-center overflow-hidden bg-white p-4 mt-5'>
          <img
            src={product.image}
            alt={product.name}
            className='h-full w-full object-contain hover:scale-105 duration-300'
            referrerPolicy='no-referrer'
          />
        </div>

        <div className='px-4 flex flex-col flex-1'>
          <h2 className='mt-3 text-lg font-medium text-gray-800 line-clamp-2 min-h-[55px]'>
            {product.name}
          </h2>

          <div className='flex items-center mt-2 text-yellow-500 text-sm'>
            {'⭐'.repeat(product.rating)}
          </div>

          <p className='text-2xl font-semibold mt-2'>₹{product.price}</p>

          <p className='text-green-700 text-sm mt-1'>FREE Delivery</p>
        </div>
      </Link>

      <div className='px-4 pb-4 mt-auto pt-4'>
        {alreadyAdded ? (
          <Link
            to='/cart'
            className='block text-center w-full bg-green-600 hover:bg-green-700 text-white py-2 text-sm font-bold rounded-full duration-300'
          >
            Added To Cart ✓
          </Link>
        ) : (
          <button
            type='button'
            onClick={() => addToCart(product)}
            className='w-full bg-yellow-400 hover:bg-yellow-500 py-2 text-sm font-bold rounded-full duration-300 cursor-pointer'
          >
            Add To Cart
          </button>
        )}
      </div>
    </div>
  )
}

export default ProductCard
