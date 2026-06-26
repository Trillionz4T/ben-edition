import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import AddPropertyModal from './AddPropertyModal'
import useAuthCheck from '../hooks/useAuthCheck'
import useAdminCheck from '../hooks/useAdminCheck'

const Navbar = ({containerStyles}) => {
    const [modalOpened, setModalOpened] = useState(false);
    const { validateLogin } = useAuthCheck();
    const { isAdmin, validateAdminAccess } = useAdminCheck();
    
    const handleAddPropertyClick = () => {
        if(validateLogin() && validateAdminAccess()) {
            setModalOpened(true);
        }
    }

    return (
        <nav className={`${containerStyles}`}>
           <NavLink to={'/'} className={({isActive})=> isActive ? "active-link !py-1" : "!py-1"}>
               Home
           </NavLink>
           <NavLink to={'/listing'} className={({isActive})=> isActive ? "active-link !py-1" : "!py-1"}>
               Listing
           </NavLink>
           <NavLink to={'mailto:kirhillah.shannah@gmail.com'} className={({isActive})=> isActive ? "active-link !py-1" : "!py-1"}>
               Contact
           </NavLink>
           
           {/* Admin-only navigation items */}
           {isAdmin() && (
               <>
                   <NavLink to={'/admin'} className={({isActive})=> isActive ? "active-link !py-1" : "!py-1"}>
                       Admin Dashboard
                   </NavLink>
                   <div onClick={handleAddPropertyClick} className={"!py-1 cursor-pointer hover:text-amber-600 transition-colors"}>
                       Quick Add Property
                   </div>
               </>
           )}
           
           <AddPropertyModal opened={modalOpened} setOpened={setModalOpened}/>
        </nav>
    )
}

export default Navbar