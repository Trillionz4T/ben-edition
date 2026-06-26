// hooks/useAdminCheck.jsx
import React from 'react'
import { useAuth0 } from '@auth0/auth0-react'
import { toast } from 'react-toastify'

const useAdminCheck = () => {
    const { isAuthenticated, user } = useAuth0();
    
    // Define allowed admin emails - replace with your actual emails
    const ADMIN_EMAILS = [
        'tehillahwebdev@gmail.com',
        'kirhillah.shannah@gmail.com',
        'benfordhomescare@gmail.com'
    ];
    
    const isAdmin = () => {
        if (!isAuthenticated || !user?.email) {
            return false;
        }
        
        return ADMIN_EMAILS.includes(user.email.toLowerCase().trim());
    };
    
    const validateAdminAccess = () => {
        if (!isAuthenticated) {
            toast.error("Please login to access this feature", 
                { position: "bottom-right" });
            return false;
        }
        
        if (!isAdmin()) {
            toast.error("You don't have permission to add properties. Only admins can create listings.", 
                { position: "bottom-right" });
            return false;
        }
        
        return true;
    };
    
    return { isAdmin, validateAdminAccess };
};

export default useAdminCheck;