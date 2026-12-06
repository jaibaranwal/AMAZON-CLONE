import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Prime() {

  return (
    <div className='bg-[#eaeded] min-h-screen flex flex-col'>

      <Navbar />

      <div className='flex-1 p-6 sm:p-10 text-center max-w-7xl w-full mx-auto'>

        <h1 className='text-3xl sm:text-5xl font-bold mb-6'>
          Welcome To Amazon Prime
        </h1>

        <p className='text-2xl mb-10'>
          Fast Delivery • Prime Video • Music • Exclusive Deals
        </p>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-8 mt-10'>

          <div className='bg-white p-8 rounded-2xl shadow-lg'>

            <h2 className='text-3xl font-bold mb-4'>
              Prime Delivery
            </h2>

            <p className='text-lg text-gray-700'>
              Get super fast free delivery on millions of products.
            </p>

          </div>

          <div className='bg-white p-8 rounded-2xl shadow-lg'>

            <h2 className='text-3xl font-bold mb-4'>
              Prime Video
            </h2>

            <p className='text-lg text-gray-700'>
              Watch latest movies, web series and Amazon Originals.
            </p>

          </div>

          <div className='bg-white p-8 rounded-2xl shadow-lg'>

            <h2 className='text-3xl font-bold mb-4'>
              Prime Music
            </h2>

            <p className='text-lg text-gray-700'>
              Ad-free music streaming with millions of songs.
            </p>

          </div>

        </div>

      </div>

      <Footer />

    </div>
  )
}

export default Prime