import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FaTimes, FaChevronRight, FaUserCircle } from 'react-icons/fa'

function Sliderbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open])

  return (
    <>
      <button
        type='button'
        aria-label='Open menu'
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className='flex items-center gap-2 font-bold cursor-pointer hover:border border-white px-2 sm:px-3 py-1 sm:py-2 rounded-md whitespace-nowrap text-white duration-300 shrink-0'
      >
        <span className='text-2xl sm:text-3xl'>☰</span>
        <span className='text-base sm:text-xl'>All</span>
      </button>

      {open && (
        <div className='fixed inset-0 z-[999]'>
          <div
            className='absolute inset-0 bg-black/80 backdrop-blur-sm'
            onClick={() => setOpen(false)}
          />

          <div className='relative w-[85vw] max-w-[380px] h-screen bg-white overflow-y-auto animate-slideLeft shadow-2xl'>
            <div className='bg-[#131921] text-white flex items-center justify-between px-6 py-5 sticky top-0 z-20 shadow-lg'>
              <Link
                to='/login'
                onClick={() => setOpen(false)}
                className='flex items-center gap-4'
              >
                <FaUserCircle className='text-5xl text-yellow-400' />
                <div>
                  <h2 className='text-2xl sm:text-3xl font-bold'>Hello, sign in</h2>
                  <p className='text-gray-300 text-sm'>Account & Lists</p>
                </div>
              </Link>

              <button
                type='button'
                aria-label='Close menu'
                onClick={() => setOpen(false)}
                className='text-4xl hover:text-red-400 duration-300 cursor-pointer'
              >
                <FaTimes />
              </button>
            </div>

            <div className='py-4'>
              <div className='px-6 py-5 border-b'>
                <h2 className='text-2xl font-bold mb-5 text-gray-800'>Trending</h2>
                <div className='space-y-5 text-lg text-gray-700'>
                  <Link to='/deals' onClick={() => setOpen(false)} className='block'>
                    <p className='cursor-pointer hover:text-orange-500 hover:translate-x-1 duration-300'>
                      Bestsellers
                    </p>
                  </Link>
                  <Link to='/deals' onClick={() => setOpen(false)} className='block'>
                    <p className='cursor-pointer hover:text-orange-500 hover:translate-x-1 duration-300'>
                      New Releases
                    </p>
                  </Link>
                  <Link to='/deals' onClick={() => setOpen(false)} className='block'>
                    <p className='cursor-pointer hover:text-orange-500 hover:translate-x-1 duration-300'>
                      Movers & Shakers
                    </p>
                  </Link>
                </div>
              </div>

              <div className='px-6 py-5 border-b'>
                <h2 className='text-2xl font-bold mb-5 text-gray-800'>Digital Content</h2>
                <div className='space-y-5 text-lg text-gray-700'>
                  <Link
                    to='/category/Electronics'
                    onClick={() => setOpen(false)}
                    className='flex items-center justify-between cursor-pointer hover:text-orange-500 duration-300'
                  >
                    <span>Echo & Alexa</span>
                    <FaChevronRight />
                  </Link>
                  <Link
                    to='/category/Electronics'
                    onClick={() => setOpen(false)}
                    className='flex items-center justify-between cursor-pointer hover:text-orange-500 duration-300'
                  >
                    <span>Fire TV</span>
                    <FaChevronRight />
                  </Link>
                  <Link
                    to='/category/Electronics'
                    onClick={() => setOpen(false)}
                    className='flex items-center justify-between cursor-pointer hover:text-orange-500 duration-300'
                  >
                    <span>Kindle E-Readers</span>
                    <FaChevronRight />
                  </Link>
                  <Link
                    to='/prime'
                    onClick={() => setOpen(false)}
                    className='flex items-center justify-between cursor-pointer hover:text-orange-500 duration-300'
                  >
                    <span>Prime Video</span>
                    <FaChevronRight />
                  </Link>
                </div>
              </div>

              <div className='px-6 py-5 border-b'>
                <h2 className='text-2xl font-bold mb-5 text-gray-800'>Shop by Category</h2>
                <div className='space-y-5 text-lg text-gray-700'>
                  {['Mobiles', 'Fashion', 'Gaming', 'Audio', 'Electronics'].map((cat) => (
                    <Link
                      key={cat}
                      to={`/category/${cat}`}
                      onClick={() => setOpen(false)}
                      className='block'
                    >
                      <p className='cursor-pointer hover:text-orange-500 hover:translate-x-1 duration-300'>
                        {cat}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>

              <div className='px-6 py-5'>
                <h2 className='text-2xl font-bold mb-5 text-gray-800'>Help & Settings</h2>
                <div className='space-y-5 text-lg text-gray-700'>
                  <Link to='/login' onClick={() => setOpen(false)} className='block'>
                    <p className='cursor-pointer hover:text-orange-500 hover:translate-x-1 duration-300'>
                      Your Account
                    </p>
                  </Link>
                  <Link to='/orders' onClick={() => setOpen(false)} className='block'>
                    <p className='cursor-pointer hover:text-orange-500 hover:translate-x-1 duration-300'>
                      Your Orders
                    </p>
                  </Link>
                  <Link to='/support' onClick={() => setOpen(false)} className='block'>
                    <p className='cursor-pointer hover:text-orange-500 hover:translate-x-1 duration-300'>
                      Customer Service
                    </p>
                  </Link>
                  <Link to='/login' onClick={() => setOpen(false)} className='block'>
                    <p className='cursor-pointer hover:text-orange-500 hover:translate-x-1 duration-300'>
                      Sign Out
                    </p>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Sliderbar
