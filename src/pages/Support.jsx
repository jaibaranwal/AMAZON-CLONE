import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Support() {

  return (
    <div className='bg-[#eaeded] min-h-screen flex flex-col'>

      <Navbar />

      <div className='flex-1 p-6 sm:p-10 max-w-7xl w-full mx-auto'>

        <h1 className='text-3xl sm:text-5xl font-bold mb-8'>
          Customer Service
        </h1>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>

          <div className='bg-white p-8 rounded-2xl shadow-lg'>

            <h2 className='text-2xl font-bold mb-4'>
              Track Your Order
            </h2>

            <p className='text-lg text-gray-700'>
              Check delivery status and tracking updates.
            </p>

          </div>

          <div className='bg-white p-8 rounded-2xl shadow-lg'>

            <h2 className='text-2xl font-bold mb-4'>
              Refund & Returns
            </h2>

            <p className='text-lg text-gray-700'>
              Request refund or return products easily.
            </p>

          </div>

          <div className='bg-white p-8 rounded-2xl shadow-lg'>

            <h2 className='text-2xl font-bold mb-4'>
              Account Settings
            </h2>

            <p className='text-lg text-gray-700'>
              Update personal information and manage account.
            </p>

          </div>

          <div className='bg-white p-8 rounded-2xl shadow-lg'>

            <h2 className='text-2xl font-bold mb-4'>
              Payment Issues
            </h2>

            <p className='text-lg text-gray-700'>
              Get help with failed or pending payments.
            </p>

          </div>

        </div>

      </div>

      <Footer />

    </div>
  )
}

export default Support