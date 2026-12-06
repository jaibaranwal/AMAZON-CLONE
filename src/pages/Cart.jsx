import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useCart } from '../context/hooks'

function Cart() {
  const { cart, removeFromCart, increaseQty, decreaseQty } = useCart()

  const totalPrice = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  )

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0)

  return (
    <div className='bg-[#eaeded] min-h-screen flex flex-col'>
      <Navbar />

      <div className='flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6'>
        <h1 className='text-3xl sm:text-4xl font-bold mb-6 sm:mb-8'>Shopping Cart</h1>

        {cart.length === 0 ? (
          <div className='bg-white p-8 sm:p-10 rounded-2xl shadow-lg text-center'>
            <h2 className='text-2xl sm:text-3xl font-bold text-gray-700'>
              Your Cart is Empty 😢
            </h2>

            <p className='mt-4 text-gray-500 text-base sm:text-lg'>
              Add some amazing products to your cart.
            </p>

            <Link to='/'>
              <button
                type='button'
                className='mt-8 bg-yellow-400 hover:bg-yellow-500 px-8 py-4 rounded-xl font-bold text-lg sm:text-xl duration-300 shadow-lg cursor-pointer'
              >
                Continue Shopping
              </button>
            </Link>
          </div>
        ) : (
          <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
            <div className='lg:col-span-2 space-y-6'>
              {cart.map((item) => (
                <div
                  key={item.id}
                  className='bg-white rounded-2xl shadow-lg p-5 sm:p-6 flex flex-col md:flex-row gap-6'
                >
                  <Link
                    to={`/product/${item.id}`}
                    className='w-full md:w-[250px] h-[220px] overflow-hidden rounded-xl bg-gray-100 shrink-0'
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className='w-full h-full object-cover'
                      referrerPolicy='no-referrer'
                    />
                  </Link>

                  <div className='flex-1 flex flex-col justify-between'>
                    <div>
                      <Link to={`/product/${item.id}`}>
                        <h2 className='text-2xl sm:text-3xl font-bold text-gray-800 hover:text-orange-600'>
                          {item.name}
                        </h2>
                      </Link>

                      <div className='flex items-center gap-1 mt-3 text-yellow-500 text-lg'>
                        {'⭐'.repeat(item.rating)}
                      </div>

                      <p className='text-2xl sm:text-3xl font-bold mt-4 sm:mt-5'>
                        ₹{item.price}
                      </p>

                      <p className='text-green-700 mt-3 font-semibold'>In Stock</p>
                    </div>

                    <div className='flex items-center gap-4 mt-6 flex-wrap'>
                      <button
                        type='button'
                        aria-label={`Decrease quantity for ${item.name}`}
                        onClick={() => decreaseQty(item.id)}
                        className='bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-lg text-2xl font-bold duration-300 cursor-pointer'
                      >
                        -
                      </button>

                      <span className='text-2xl font-bold'>{item.quantity}</span>

                      <button
                        type='button'
                        aria-label={`Increase quantity for ${item.name}`}
                        onClick={() => increaseQty(item.id)}
                        className='bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-lg text-2xl font-bold duration-300 cursor-pointer'
                      >
                        +
                      </button>

                      <button
                        type='button'
                        onClick={() => removeFromCart(item.id)}
                        className='sm:ml-4 bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl font-bold text-base sm:text-lg duration-300 shadow-md cursor-pointer'
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className='bg-white rounded-2xl shadow-lg p-6 sm:p-8 h-fit lg:sticky lg:top-28'>
              <h2 className='text-2xl sm:text-3xl font-bold mb-6'>Order Summary</h2>

              <div className='space-y-4 text-lg'>
                <div className='flex justify-between'>
                  <span>Items</span>
                  <span>{totalItems}</span>
                </div>

                <div className='flex justify-between'>
                  <span>Delivery</span>
                  <span className='text-green-600 font-bold'>FREE</span>
                </div>

                <hr />

                <div className='flex justify-between text-2xl sm:text-3xl font-bold'>
                  <span>Total</span>
                  <span>₹{totalPrice}</span>
                </div>
              </div>

              <Link to='/checkout'>
                <button
                  type='button'
                  className='w-full mt-8 bg-yellow-400 hover:bg-yellow-500 py-4 rounded-xl font-bold text-xl duration-300 shadow-lg cursor-pointer'
                >
                  Proceed to Buy
                </button>
              </Link>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}

export default Cart
