import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Login() {
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    navigate('/')
  }

  return (
    <div className='bg-[#eaeded] min-h-screen flex flex-col'>
      <Navbar />

      <div className='flex-1 flex justify-center items-center p-6 sm:p-10'>
        <form
          onSubmit={handleSubmit}
          className='bg-white p-8 sm:p-10 rounded-2xl shadow-xl w-full max-w-md'
        >
          <h1 className='text-3xl sm:text-4xl font-bold mb-8'>Sign In</h1>

          <input
            type='email'
            placeholder='Enter Email'
            required
            className='border w-full p-3 rounded-lg mb-5 outline-none'
          />

          <input
            type='password'
            placeholder='Enter Password'
            required
            className='border w-full p-3 rounded-lg mb-5 outline-none'
          />

          <button
            type='submit'
            className='bg-yellow-400 hover:bg-yellow-500 w-full py-3 rounded-lg font-bold text-lg cursor-pointer duration-300'
          >
            Continue
          </button>

          <p className='mt-6 text-sm text-gray-600'>
            By continuing, you agree to Amazon Clone conditions of use.
          </p>
        </form>
      </div>

      <Footer />
    </div>
  )
}

export default Login
