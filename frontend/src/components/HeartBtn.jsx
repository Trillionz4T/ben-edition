import React, { useContext } from 'react';
import { FaHeart } from 'react-icons/fa6';
import useAuthCheck from '../hooks/useAuthCheck';
import { useAuth0 } from '@auth0/auth0-react';
import UserDetailContext from '../context/UserDetailContext';
import { useMutation } from '@tanstack/react-query';
import { toFav } from '../utils/api';
import { toast } from 'react-toastify';
import { updateFavourites } from '../utils/common';

const HeartBtn = ({ id }) => {
  const { validateLogin } = useAuthCheck();
  const { user, getAccessTokenSilently } = useAuth0();
  const { UserDetails = {}, setUserDetails } = useContext(UserDetailContext);
  const { favourites = [] } = UserDetails;

  // ✅ Check if current property is already favourited
  const isFavourited = favourites.includes(id);

  const { mutate } = useMutation({
    mutationFn: async () => {
      const token = await getAccessTokenSilently({
        authorizationParams: {
          audience: "http://localhost:3000",
          scope: "openid profile email"
        },
        cacheMode: 'off'
      });

      return toFav(id, user?.email, token);
    },
    // ✅ Optimistic update - immediately update UI
    onMutate: () => {
      const newFavourites = updateFavourites(id, favourites);
      setUserDetails((prev) => ({
        ...prev,
        favourites: newFavourites,
      }));
      
      // Return previous state in case we need to rollback
      return { previousFavourites: favourites };
    },
    onSuccess: (data, variables, context) => {
      // ✅ Update with server response if available, otherwise keep optimistic update
      if (data?.user?.favResidenciesID) {
        setUserDetails((prev) => ({
          ...prev,
          favourites: data.user.favResidenciesID,
        }));
      }
      
      // ✅ Show appropriate message based on action
      const message = isFavourited ? "Removed from favourites" : "Added to favourites";
      toast.success(data?.message || message);
    },
    onError: (err, variables, context) => {
      console.error("Fav error:", err);
      
      // ✅ Rollback to previous state on error
      if (context?.previousFavourites) {
        setUserDetails((prev) => ({
          ...prev,
          favourites: context.previousFavourites,
        }));
      }
      
      toast.error("Failed to update favourites");
    },
  });

  const handleLike = () => {
    if (validateLogin()) {
      mutate();
    }
  };

  const heartStyle = isFavourited
    ? {
        color: '#FFD700',
        textShadow: `
          0 0 5px #FFD700,
          0 0 10px #FFD700,
          0 0 20px #FFD700,
          0 0 40px #FFD700,
          0 0 60px #FFD700
        `,
        animation: 'neonPulse 1.5s infinite alternate',
        transition: 'all 0.3s ease-in-out',
      }
    : {
        color: 'white',
        textShadow: 'none',
        transition: 'all 0.3s ease-in-out',
      };

  return (
    <>
      <FaHeart
        onClick={(e) => {
          e.stopPropagation();
          handleLike();
        }}
        size={23}
        className="cursor-pointer"
        style={heartStyle}
      />
      <style>{`
        @keyframes neonPulse {
          0% {
            text-shadow: 0 0 5px #FFD700, 0 0 10px #FFD700, 0 0 20px #FFD700, 0 0 40px #FFD700, 0 0 60px #FFD700;
          }
          50% {
            text-shadow: 0 0 10px #FFD700, 0 0 20px #FFD700, 0 0 30px #FFD700, 0 0 50px #FFD700, 0 0 80px #FFD700;
          }
          100% {
            text-shadow: 0 0 5px #FFD700, 0 0 10px #FFD700, 0 0 20px #FFD700, 0 0 40px #FFD700, 0 0 60px #FFD700;
          }
        }
      `}</style>
    </>
  );
};

export default HeartBtn;