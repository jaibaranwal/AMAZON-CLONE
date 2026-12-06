import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useCart } from '../context/hooks'

function Orders() {
  const { orders } = useCart()

  return (
    <div className='bg-[#eaeded] min-h-screen flex flex-col'>
      <Navbar />

      <div className='flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6'>
        <h1 className='text-3xl sm:text-5xl font-bold mb-8 sm:mb-10'>Your Orders</h1>

        {orders.length === 0 ? (
          <div className='bg-white p-8 sm:p-10 rounded-2xl shadow-lg'>
            <p className='text-2xl sm:text-3xl text-gray-700 font-bold'>
              No Orders Yet 😢
            </p>

            <p className='mt-4 text-base sm:text-lg text-gray-500'>
              Looks like you haven&apos;t placed any order.
            </p>
          </div>
        ) : (
          <div className='space-y-8'>
            {orders.map((item, index) => (
              <div
                key={`${item.id}-${index}`}
                className='bg-white rounded-3xl shadow-lg p-5 sm:p-6 flex flex-col md:flex-row gap-6 sm:gap-8'
              >
                <Link
                  to={`/product/${item.id}`}
                  className='w-full md:w-[250px] h-[220px] bg-gray-100 rounded-2xl overflow-hidden shrink-0'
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
                      <h2 className='text-2xl sm:text-4xl font-bold text-gray-800 hover:text-orange-600'>
                        {item.name}
                      </h2>
                    </Link>

                    <div className='flex items-center gap-1 mt-4 text-yellow-500 text-lg'>
                      {'⭐'.repeat(item.rating)}
                    </div>

                    <p className='text-2xl sm:text-3xl font-bold mt-4 sm:mt-5'>
                      ₹{item.price}
                    </p>

                    <p className='mt-4 text-lg text-gray-600'>
                      Quantity:
                      <span className='font-bold ml-2'>{item.quantity}</span>
                    </p>
                  </div>

                  <div className='mt-6 flex flex-wrap gap-4'>
                    <div className='bg-green-100 text-green-700 px-5 py-3 rounded-xl font-bold text-base sm:text-lg'>
                      Ordered Successfully
                    </div>

                    <div className='bg-blue-100 text-blue-700 px-5 py-3 rounded-xl font-bold text-base sm:text-lg'>
                      Delivery by Tomorrow
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}

export default Orders
