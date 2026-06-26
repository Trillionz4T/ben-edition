// hooks/useFavourites.jsx - FIXED VERSION
import { useContext, useEffect, useRef, useCallback } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getAllFav } from '../utils/api';
import UserDetailContext from '../context/UserDetailContext';
import { useAuth0 } from '@auth0/auth0-react';

const useFavourites = () => {
  const { UserDetails, setUserDetails } = useContext(UserDetailContext);
  const queryRef = useRef();
  const { user } = useAuth0();

  const { data = [], isLoading, isError, refetch } = useQuery({
    queryKey: ['allFavourites', user?.email, UserDetails?.token],
    queryFn: async () => {
      if (!user?.email || !UserDetails?.token) return [];
      const result = await getAllFav(user.email, UserDetails.token);
      return result || [];
    },
    enabled: !!user?.email && !!UserDetails?.token,
    staleTime: 30000,
    refetchOnWindowFocus: false,
  });

  // Use useCallback to prevent setUserDetails from changing on every render
  const updateUserDetails = useCallback((data) => {
    if (setUserDetails && data && Array.isArray(data)) {
      setUserDetails((prev) => {
        // Only update if the data has actually changed
        const prevFavourites = prev?.favourites || [];
        if (JSON.stringify(prevFavourites) !== JSON.stringify(data)) {
          return { ...prev, favourites: data };
        }
        return prev;
      });
    }
  }, [setUserDetails]);

  // Update context when data changes - with proper dependency array
  useEffect(() => {
    updateUserDetails(data);
  }, [data, updateUserDetails]);

  queryRef.current = refetch;

  useEffect(() => {
    if (queryRef.current && UserDetails?.token) {
      queryRef.current();
    }
  }, [UserDetails?.token]);

  return { 
    data: UserDetails?.favourites || data, 
    isError, 
    isLoading, 
    refetch 
  };
};

export default useFavourites;