import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import Navbar from './Navbar';
import { MdMenu, MdClose } from "react-icons/md";
import { LuUserRound } from "react-icons/lu";
import { useAuth0 } from "@auth0/auth0-react";
import ProfileMenu from "./ProfileMenu";

const Header = () => {
  const [active, setActive] = useState(false);  
  const [menuOpened, setMenuOpened] = useState(false);

  const toggleMenu = () => {
    setMenuOpened((prev) => !prev);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0 && menuOpened) {
        setMenuOpened(false);
      }
      setActive(window.scrollY > 30); // ✅ fixed typo
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [menuOpened]);

  const {loginWithRedirect, isAuthenticated, user, logout} = useAuth0();

  return (
    <header
      className={`
        ${active 
          ? "py-2 bg-white/80 shadow-md backdrop-blur-md" 
          : "py-4 bg-white/30 backdrop-blur-sm"} 
        hover:shadow-lg 
        fixed top-0 w-full left-0 right-0 z-50 
        transition-all duration-300 ease-in-out
      `}
    >
      {/* CONTAINER */}
      <div className="flexBetween">
        {/* LOGO */}
        <div>
          <Link to={"/"}>
            <img src={logo} alt="best real estate company logo" className="h-16" />
          </Link>
        </div>

        {/* NAVBAR */}
        <div className="flexCenter gap-x-4">
          {/* desktop */}
          <Navbar containerStyles={"hidden xl:flex gap-x-5 xl:gap-x-12 capitalize medium-15"} />

          {/* mobile */} 
          <Navbar 
            containerStyles={`${
              menuOpened 
                ? "flex items-start flex-col gap-y-8 capitalize fixed top-20 right-8 !p-12 bg-white/95 shadow-md rounded-2xl w-64 medium-15 ring-1 ring-slate-900/5 transition-all duration-300 z-50" 
                : "flex items-start flex-col gap-y-8 capitalize fixed top-20 -right-[100%] !p-12 bg-white/95 shadow-md rounded-2xl w-64 medium-15 ring-1 ring-slate-900/5 transition-all duration-300"
            }`}
          />
        </div>

        {/* buttons */}
        <div className="flexBetween gap-x-3 sm:gap-x-5 bold-16">
          {!menuOpened ? (
            <MdMenu onClick={toggleMenu} className="xl:hidden cursor-pointer text-3xl" />
          ) : (
            <MdClose onClick={toggleMenu} className="xl:hidden cursor-pointer text-3xl" />
          )}

          {!isAuthenticated ? (
            <button onClick={loginWithRedirect} className="flexCenter gap-x-2 !px-5 btn-dark">
              <LuUserRound className="text-xl" />
              <span>Login</span>
            </button>
          ) : (
            <ProfileMenu user={user} logout={logout}/>
          )}

        </div>
      </div>
    </header>
  );
};

export default Header;
