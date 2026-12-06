import { Link } from 'react-router-dom'

function Success() {
  return (
    <div className='bg-[#eaeded] min-h-screen flex items-center justify-center p-6'>
      <div className='bg-white rounded-3xl shadow-2xl p-8 sm:p-12 text-center max-w-2xl w-full'>
        <div className='text-7xl sm:text-8xl mb-6'>✅</div>

        <h1 className='text-3xl sm:text-5xl font-bold text-green-600'>
          Order Placed Successfully
        </h1>

        <p className='mt-6 text-lg sm:text-xl text-gray-600 leading-8 sm:leading-9'>
          Thank you for shopping with Amazon Clone.
          Your order will be delivered soon 🚚
        </p>

        <div className='mt-10 flex flex-col sm:flex-row justify-center gap-4'>
          <Link to='/'>
            <button
              type='button'
              className='w-full sm:w-auto bg-yellow-400 hover:bg-yellow-500 px-10 py-4 rounded-xl text-xl sm:text-2xl font-bold duration-300 shadow-lg cursor-pointer'
            >
              Continue Shopping
            </button>
          </Link>

          <Link to='/orders'>
            <button
              type='button'
              className='w-full sm:w-auto bg-gray-200 hover:bg-gray-300 px-8 py-4 rounded-xl text-xl sm:text-2xl font-bold duration-300 cursor-pointer'
            >
              View Orders
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Success
