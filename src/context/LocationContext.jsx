import { useState } from 'react'
import { LocationContext } from './hooks'

export const LocationProvider = ({ children }) => {
  const [location, setLocation] = useState(() => {
    return localStorage.getItem('amazon-location') || 'Noida'
  })

  const updateLocation = (newLocation) => {
    setLocation(newLocation)
    localStorage.setItem('amazon-location', newLocation)
  }

  return (
    <LocationContext.Provider
      value={{
        location,
        updateLocation,
      }}
    >
      {children}
    </LocationContext.Provider>
  )
}
