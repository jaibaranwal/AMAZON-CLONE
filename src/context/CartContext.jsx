import { useState, useEffect } from 'react'
import { CartContext } from './hooks'

function readStoredList(key) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => readStoredList('amazon-cart'))
  const [orders, setOrders] = useState(() => readStoredList('amazon-orders'))

  useEffect(() => {
    localStorage.setItem('amazon-cart', JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    localStorage.setItem('amazon-orders', JSON.stringify(orders))
  }, [orders])

  const addToCart = (product) => {
    setCart((prev) => {
      const exist = prev.find((item) => item.id === product.id)
      if (exist) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id))
  }

  const increaseQty = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    )
  }

  const decreaseQty = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity > 1 ? item.quantity - 1 : 1 }
          : item
      )
    )
  }

  const placeOrder = () => {
    setCart((prevCart) => {
      if (prevCart.length === 0) return prevCart
      setOrders((prevOrders) => [...prevOrders, ...prevCart])
      return []
    })
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        orders,
        addToCart,
        removeFromCart,
        increaseQty,
        decreaseQty,
        placeOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export default CartProvider
