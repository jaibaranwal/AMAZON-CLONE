import {
  FaShoppingCart,
  FaSearch,
  FaMapMarkerAlt,
  FaTimes,
} from 'react-icons/fa'

import { IoMdArrowDropdown } from 'react-icons/io'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation as useRouterLocation, useNavigate } from 'react-router-dom'
import { useCart, useSearch, useLocation, useLanguage } from '../context/hooks'
import products from '../data/products'
import Sliderbar from './Sliderbar'

function Navbar() {
  const { cart } = useCart()
  const { search, setSearch } = useSearch()
  const { location, updateLocation } = useLocation()
  const { language, changeLanguage, text } = useLanguage()
  const navigate = useNavigate()
  const routerLocation = useRouterLocation()

  const [newLocation, setNewLocation] = useState('')
  const [showLanguage, setShowLanguage] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(false)

  const locationDialogRef = useRef(null)
  const searchBoxRef = useRef(null)
  const languageMenuRef = useRef(null)
  const pressedOutsideRef = useRef(false)

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0)

  const suggestions = products
    .map((item) => item.name)
    .filter((name) => name.toLowerCase().includes(search.toLowerCase()))
    .slice(0, 6)

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target)) {
        setShowSuggestions(false)
      }
      if (languageMenuRef.current && !languageMenuRef.current.contains(e.target)) {
        setShowLanguage(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const openLocationDialog = () => {
    setNewLocation(location)
    locationDialogRef.current?.showModal()
  }

  const closeLocationDialog = () => {
    locationDialogRef.current?.close()
  }

  const handleLocationSave = (e) => {
    e.preventDefault()
    if (newLocation.trim()) {
      updateLocation(newLocation.trim())
      closeLocationDialog()
    }
  }

  const isOutsideDialog = (e, dialog) => {
    const rect = dialog.getBoundingClientRect()
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    )
  }

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    setShowSuggestions(false)
    if (routerLocation.pathname !== '/') {
      navigate('/')
    }
  }

  const handleSuggestionClick = (itemName) => {
    setSearch(itemName)
    setShowSuggestions(false)
    if (routerLocation.pathname !== '/') {
      navigate('/')
    }
  }

  const handleCategoryChange = (e) => {
    const value = e.target.value
    if (value === 'All') {
      navigate('/')
    } else {
      navigate(`/category/${value}`)
    }
  }

  return (
    <div className='sticky top-0 z-50 shadow-lg'>
      <div className='bg-[#131921] text-white flex flex-wrap lg:flex-nowrap items-center justify-between px-3 sm:px-5 py-2.5 sm:py-3 gap-2 sm:gap-4 lg:gap-5'>
        <Link to='/' className='shrink-0'>
          <img
            src='https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg'
            alt='amazon'
            className='w-[95px] sm:w-[130px] h-[32px] sm:h-[40px] object-contain invert brightness-0'
          />
        </Link>

        <button
          type='button'
          onClick={openLocationDialog}
          className='hidden md:flex items-center gap-2 hover:border border-white px-2 py-1 cursor-pointer rounded-sm text-left shrink-0'
        >
          <FaMapMarkerAlt className='text-xl text-yellow-400' />
          <div className='leading-4'>
            <p className='text-xs text-gray-300'>{text.deliver}</p>
            <h2 className='font-bold text-sm uppercase'>{location}</h2>
          </div>
        </button>

        <div ref={searchBoxRef} className='relative flex flex-1 basis-full lg:basis-auto order-last lg:order-none min-w-0 max-w-[900px]'>
          <form
            onSubmit={handleSearchSubmit}
            className='flex flex-1 min-w-0 h-[42px] sm:h-[46px] bg-white rounded-md overflow-hidden border-2 border-transparent focus-within:border-orange-400'
          >
            <select
              aria-label='Category filter'
              onChange={handleCategoryChange}
              defaultValue='All'
              className='bg-gray-200 text-black px-2 sm:px-3 text-xs sm:text-sm outline-none shrink-0'
            >
              <option value='All'>All</option>
              <option value='Mobiles'>{text.mobiles}</option>
              <option value='Fashion'>{text.fashion}</option>
              <option value='Gaming'>{text.gaming}</option>
              <option value='Audio'>{text.audio}</option>
            </select>

            <input
              type='text'
              placeholder={text.search}
              value={search}
              onFocus={() => setShowSuggestions(search.length > 0)}
              onChange={(e) => {
                setSearch(e.target.value)
                setShowSuggestions(e.target.value.length > 0)
              }}
              onKeyDown={(e) => {
                if (e.key === 'Escape') setShowSuggestions(false)
              }}
              className='flex-1 min-w-0 px-3 sm:px-4 text-black outline-none text-sm sm:text-lg'
            />

            <button
              type='submit'
              aria-label='Search'
              className='bg-[#febd69] hover:bg-[#f3a847] px-4 sm:px-6 text-black text-xl sm:text-2xl duration-300 shrink-0 cursor-pointer'
            >
              <FaSearch />
            </button>
          </form>

          {showSuggestions && search.length > 0 && suggestions.length > 0 && (
            <div className='absolute top-12 sm:top-14 left-0 w-full bg-white shadow-2xl rounded-md overflow-hidden z-50'>
              {suggestions.map((item) => (
                <button
                  type='button'
                  key={item}
                  onClick={() => handleSuggestionClick(item)}
                  className='w-full text-left px-4 py-3 hover:bg-gray-100 cursor-pointer text-black border-b last:border-b-0 block'
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>

        <div ref={languageMenuRef} className='relative hidden lg:block shrink-0'>
          <button
            type='button'
            onClick={() => setShowLanguage(!showLanguage)}
            className='flex items-center gap-1 hover:border border-white px-2 py-1 cursor-pointer rounded-sm'
          >
            <img
              src='https://flagcdn.com/w40/in.png'
              alt='india'
              className='w-5'
            />
            <span className='font-bold text-sm'>{language}</span>
            <IoMdArrowDropdown />
          </button>

          {showLanguage && (
            <div className='absolute top-12 left-0 bg-white text-black shadow-2xl rounded-md w-[140px] overflow-hidden z-50'>
              {['EN', 'HI', 'FR', 'ES'].map((lang) => (
                <button
                  type='button'
                  key={lang}
                  onClick={() => {
                    changeLanguage(lang)
                    setShowLanguage(false)
                  }}
                  className='w-full text-left px-4 py-3 hover:bg-gray-100 cursor-pointer text-sm font-medium block'
                >
                  {lang}
                </button>
              ))}
            </div>
          )}
        </div>

        <Link to='/login' className='hidden md:block shrink-0'>
          <div className='hover:border border-white px-2 py-1 cursor-pointer leading-4 rounded-sm'>
            <p className='text-xs'>{text.signin}</p>
            <h2 className='font-bold text-sm'>{text.account}</h2>
          </div>
        </Link>

        <Link to='/orders' className='hidden md:block shrink-0'>
          <div className='hover:border border-white px-2 py-1 cursor-pointer leading-4 rounded-sm'>
            <p className='text-xs'>{text.returns}</p>
            <h2 className='font-bold text-sm'>{text.orders}</h2>
          </div>
        </Link>

        <Link
          to='/cart'
          className='flex items-end hover:border border-white px-2 py-1 rounded-sm shrink-0'
        >
          <div className='relative flex items-center'>
            <FaShoppingCart className='text-3xl sm:text-4xl' />
            <span className='absolute -top-2 left-3.5 sm:left-4 bg-[#131921] px-1 rounded-full text-yellow-400 font-bold text-xs sm:text-sm leading-tight'>
              {cartCount}
            </span>
          </div>
          <span className='font-bold text-xs sm:text-sm ml-1'>{text.cart}</span>
        </Link>
      </div>

      <div className='bg-[#232f3e] text-white flex items-center gap-4 sm:gap-6 px-3 sm:px-4 py-1.5 text-sm overflow-x-auto no-scrollbar'>
        <Sliderbar />

        <Link to='/deals'>
          <p className='hover:border border-white px-2 py-1 whitespace-nowrap rounded-sm'>
            {text.deals}
          </p>
        </Link>

        <Link to='/category/Mobiles'>
          <p className='hover:border border-white px-2 py-1 whitespace-nowrap rounded-sm'>
            {text.mobiles}
          </p>
        </Link>

        <Link to='/category/Fashion'>
          <p className='hover:border border-white px-2 py-1 whitespace-nowrap rounded-sm'>
            {text.fashion}
          </p>
        </Link>

        <Link to='/category/Gaming'>
          <p className='hover:border border-white px-2 py-1 whitespace-nowrap rounded-sm'>
            {text.gaming}
          </p>
        </Link>

        <Link to='/category/Audio'>
          <p className='hover:border border-white px-2 py-1 whitespace-nowrap rounded-sm'>
            {text.audio}
          </p>
        </Link>

        <Link to='/prime'>
          <p className='hover:border border-white px-2 py-1 whitespace-nowrap rounded-sm'>
            {text.prime}
          </p>
        </Link>

        <Link to='/support'>
          <p className='hover:border border-white px-2 py-1 whitespace-nowrap rounded-sm'>
            {text.support}
          </p>
        </Link>

        <div className='ml-auto hidden lg:block'>
          <h2 className='text-lg xl:text-xl font-bold text-orange-400 whitespace-nowrap'>
            {text.sale}
          </h2>
        </div>
      </div>

      <dialog
        ref={locationDialogRef}
        closedby='any'
        aria-labelledby='location-dialog-title'
        onPointerDown={(e) => {
          if (locationDialogRef.current) {
            pressedOutsideRef.current = isOutsideDialog(e, locationDialogRef.current)
          }
        }}
        onPointerUp={(e) => {
          if (
            pressedOutsideRef.current &&
            locationDialogRef.current &&
            isOutsideDialog(e, locationDialogRef.current)
          ) {
            closeLocationDialog()
          }
        }}
        className='m-auto bg-white p-6 sm:p-8 rounded-lg w-[90vw] max-w-[400px] shadow-2xl border-0'
      >
        <div className='flex items-center justify-between mb-5'>
          <h1 id='location-dialog-title' className='text-2xl sm:text-3xl font-bold text-black'>
            {text.changeLocation}
          </h1>
          <button
            type='button'
            aria-label='Close location dialog'
            onClick={closeLocationDialog}
            className='text-gray-500 hover:text-black text-xl p-1 cursor-pointer'
          >
            <FaTimes />
          </button>
        </div>

        <form onSubmit={handleLocationSave}>
          <input
            type='text'
            placeholder='Enter City'
            value={newLocation}
            onChange={(e) => setNewLocation(e.target.value)}
            autoFocus
            className='w-full border p-3 sm:p-4 rounded-md outline-none text-black'
          />

          <button
            type='submit'
            className='w-full mt-5 bg-yellow-400 hover:bg-yellow-500 py-3 rounded-md font-bold text-lg duration-300 cursor-pointer text-black'
          >
            {text.saveLocation}
          </button>
        </form>
      </dialog>
    </div>
  )
}

export default Navbar
