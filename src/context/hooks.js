import { createContext, useContext } from 'react'

export const CartContext = createContext()
export const LanguageContext = createContext()
export const LocationContext = createContext()
export const SearchContext = createContext()

export const useCart = () => useContext(CartContext)
export const useLanguage = () => useContext(LanguageContext)
export const useLocation = () => useContext(LocationContext)
export const useSearch = () => useContext(SearchContext)
