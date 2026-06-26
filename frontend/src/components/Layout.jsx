import React, { useContext, useEffect, useCallback } from 'react'
import Header from './Header'
import Footer from './Footer'
import { Outlet } from 'react-router-dom'
import { useAuth0 } from '@auth0/auth0-react'
import UserDetailContext from '../context/UserDetailContext'
import { useMutation } from '@tanstack/react-query'
import { createUser } from '../utils/api'
import useFavourites from '../hooks/useFavourites'
import useBookings from '../hooks/useBookings'

const Layout = () => {
  useFavourites();
  useBookings();

  const { isAuthenticated, user, getAccessTokenSilently } = useAuth0()
  const { setUserDetails } = useContext(UserDetailContext)

  const { mutate } = useMutation({
    mutationKey: ['createUser', user?.email],
    mutationFn: (token) => createUser(user?.email, token),
    onError: (error) => {
      console.error("Error creating user:", error);
    }
  })

  // ✅ Use useCallback to prevent function recreation
  const getTokenAndRegister = useCallback(async () => {
    if (!isAuthenticated || !user?.email) return;
    
    try {
      const token = await getAccessTokenSilently({
        authorizationParams: {
          audience: "http://localhost:3000",
          scope: "openid profile email",
        },
        cacheMode: 'off'
      })

      if (token) {
        // ✅ Update context with token
        setUserDetails((prev) => ({ ...prev, token }))
        
        // ✅ Register user
        mutate(token)
      }
    } catch (err) {
      console.error("Error getting token:", err)
    }
  }, [isAuthenticated, user?.email, getAccessTokenSilently, mutate, setUserDetails])

  // ✅ Only run effect when authentication state changes
  useEffect(() => {
    if (isAuthenticated && user?.email) {
      getTokenAndRegister()
    }
  }, [isAuthenticated, user?.email, getTokenAndRegister])

  return (
    <>
      <div>
        <Header />
        <Outlet />
      </div>
      <Footer />
    </>
  )
}

export default Layout