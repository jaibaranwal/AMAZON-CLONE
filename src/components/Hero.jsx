import { useEffect, useState } from 'react'

const images = [
  'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=1920&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1607083206968-13611e3d76db?q=80&w=1920&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1607082350899-7e105aa886ae?q=80&w=1920&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1607082349566-187342175e2f?q=80&w=1920&auto=format&fit=crop',
]

function Hero() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1))
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className='relative w-full overflow-hidden bg-white'>
      <img
        src={images[current]}
        alt='banner'
        className='w-full h-[260px] sm:h-[420px] lg:h-[620px] object-cover duration-500'
      />

      <div className='absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#e3e6e6]' />

      <button
        type='button'
        aria-label='Previous slide'
        onClick={() =>
          setCurrent(current === 0 ? images.length - 1 : current - 1)
        }
        className='absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 text-white text-5xl sm:text-7xl font-light cursor-pointer'
      >
        ‹
      </button>

      <button
        type='button'
        aria-label='Next slide'
        onClick={() =>
          setCurrent(current === images.length - 1 ? 0 : current + 1)
        }
        className='absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 text-white text-5xl sm:text-7xl font-light cursor-pointer'
      >
        ›
      </button>
    </div>
  )
}

export default Hero
