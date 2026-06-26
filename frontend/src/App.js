import React, { Suspense } from "react";
import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Layout from "./components/Layout";
import Property from "./pages/Property";
import Favourites from "./pages/Favourites";
import Bookings from "./pages/Bookings";
import Listing from "./pages/Listing";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import UserDetailContext from "./context/UserDetailContext";
import { CurrencyProvider } from "./context/CurrencyContext";

// Existing pages
import PrivacyPolicy from "./pages/Privacypolicy";
import TermsAndConditions from "./pages/Terms";
import CookieSettings from "./pages/Cookies";

// New admin components
import AdminDashboard from "./components/AdminDashboard";
import ProtectedAdminRoute from "./components/ProtectedAdminRoute";

const App = () => {
  const queryClient = new QueryClient()
  const [UserDetails, setUserDetails] = useState({
    favourites: [],
    bookings: [],
    token: null
  });

  return (
    <CurrencyProvider>
      <UserDetailContext.Provider value={{ UserDetails, setUserDetails }}>
        <QueryClientProvider client={queryClient}>
          <BrowserRouter>
            <Suspense fallback={<div>Loading...</div>}>
              <Routes>
                <Route element={<Layout />}>
                  <Route path="/" element={<Home />} />
                  <Route path="/listing">
                    <Route index element={<Listing />} />
                    <Route path=":id" element={<Property />} />
                  </Route>
                  <Route path="/bookings" element={<Bookings />} />
                  <Route path="/favourites" element={<Favourites />} />

                  {/* Admin Dashboard Route - Protected */}
                  <Route 
                    path="/admin" 
                    element={
                      <ProtectedAdminRoute>
                        <AdminDashboard />
                      </ProtectedAdminRoute>
                    } 
                  />

                  {/* Existing policy pages */}
                  <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                  <Route path="/terms-conditions" element={<TermsAndConditions />} />
                  <Route path="/cookie-settings" element={<CookieSettings />} />
                </Route>
              </Routes>
            </Suspense>
          </BrowserRouter>
          <ToastContainer />
          <ReactQueryDevtools initialIsOpen={false} />
        </QueryClientProvider>
      </UserDetailContext.Provider>
    </CurrencyProvider>
  );
};

export default App;