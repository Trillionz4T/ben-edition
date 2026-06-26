import React from 'react'
import { useAuth0 } from '@auth0/auth0-react'
import { toast } from 'react-toastify'

const useAuthCheck = () => {
    const { isAuthenticated } = useAuth0();
    const validateLogin = () => {
        if (!isAuthenticated) {
            toast.error("Please login to access this page",
                { position: "bottom-right"})
        } else return true
    }
    
  return (
    {validateLogin}
  )
}

export default useAuthCheck