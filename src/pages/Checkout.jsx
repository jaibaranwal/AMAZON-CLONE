import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useCart } from '../context/hooks'

function Checkout() {
  const navigate = useNavigate()
  const { cart, placeOrder } = useCart()
  const [paymentMethod, setPaymentMethod] = useState('UPI')

  const totalPrice = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  )

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0)

  const handlePayment = (e) => {
    e.preventDefault()
    if (cart.length === 0) return
    placeOrder()
    navigate('/success')
  }

  return (
    <div className='bg-[#eaeded] min-h-screen flex flex-col'>
      <Navbar />

      <div className='flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6'>
        <h1 className='text-3xl sm:text-5xl font-bold mb-8 sm:mb-10'>Checkout</h1>

        {cart.length === 0 ? (
          <div className='bg-white rounded-3xl shadow-lg p-8 sm:p-10 text-center'>
            <h2 className='text-2xl sm:text-3xl font-bold text-gray-700'>
              Your cart is empty
            </h2>
            <p className='mt-3 text-gray-500 text-base sm:text-lg'>
              Add items to your cart before checking out.
            </p>
            <Link
              to='/'
              className='inline-block mt-6 bg-yellow-400 hover:bg-yellow-500 px-8 py-3 rounded-xl font-bold text-lg duration-300'
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <form onSubmit={handlePayment} className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
            <div className='lg:col-span-2 bg-white rounded-3xl shadow-lg p-6 sm:p-8'>
              <h2 className='text-2xl sm:text-3xl font-bold mb-6 sm:mb-8'>
                Delivery Address
              </h2>

              <div className='space-y-4 sm:space-y-5'>
                <input
                  type='text'
                  placeholder='Full Name'
                  className='w-full border p-3.5 sm:p-4 rounded-xl outline-none'
                />

                <input
                  type='tel'
                  placeholder='Mobile Number'
                  className='w-full border p-3.5 sm:p-4 rounded-xl outline-none'
                />

                <input
                  type='text'
                  placeholder='Address'
                  className='w-full border p-3.5 sm:p-4 rounded-xl outline-none'
                />

                <input
                  type='text'
                  placeholder='City'
                  className='w-full border p-3.5 sm:p-4 rounded-xl outline-none'
                />

                <input
                  type='text'
                  placeholder='Pincode'
                  className='w-full border p-3.5 sm:p-4 rounded-xl outline-none'
                />
              </div>

              <h2 className='text-2xl sm:text-3xl font-bold mt-10 sm:mt-12 mb-6 sm:mb-8'>
                Payment Method
              </h2>

              <div className='space-y-4 sm:space-y-5'>
                {['UPI', 'Credit / Debit Card', 'Cash on Delivery'].map((method) => (
                  <label
                    key={method}
                    className='border p-4 sm:p-5 rounded-xl flex items-center gap-4 cursor-pointer hover:border-yellow-400'
                  >
                    <input
                      type='radio'
                      name='payment'
                      value={method}
                      checked={paymentMethod === method}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <span className='text-lg sm:text-xl'>{method}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className='bg-white rounded-3xl shadow-lg p-6 sm:p-8 h-fit lg:sticky lg:top-28'>
              <h2 className='text-2xl sm:text-3xl font-bold mb-6 sm:mb-8'>
                Order Summary
              </h2>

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

              <button
                type='submit'
                className='w-full mt-8 bg-yellow-400 hover:bg-yellow-500 py-4 rounded-xl font-bold text-xl sm:text-2xl duration-300 shadow-lg cursor-pointer'
              >
                Place Order
              </button>
            </div>
          </form>
        )}
      </div>

      <Footer />
    </div>
  )
}

export default Checkout
