import axios from "axios";
import dayjs from "dayjs";
import { toast } from "react-toastify";

export const api = axios.create({
  baseURL: "http://localhost:8000/api",
});

// ✅ Get all properties
export const getAllProperties = async () => {
  try {
    const response = await api.get("/residency/allresd", { timeout: 10000 });
    return response.data.reverse();
  } catch (error) {
    toast.error("Something went wrong while fetching properties");
    throw error;
  }
};

// ✅ Get a single property by ID
export const getProperty = async (id) => {
  try {
    const response = await api.get(`/residency/${id}`, { timeout: 10000 });
    return response.data;
  } catch (error) {
    toast.error("Something went wrong while fetching property");
    throw error;
  }
};

export const createUser = async (email, token) => {
  try { 
      await api.post(`/user/register`, { email },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          }
        }
      ) 
  } catch (error) {
    toast.error("Something went wrong, Please try again");
    throw error;
  } 
}

export const bookVisit = async (date, Id, email, token) => {
  try { 
      const response = await api.post(`/user/bookVisit/${Id}`,
        {
         email,
        date: dayjs(date).format("YYYY-MM-DD"),  // ✅ keep clean
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          }
        }
      );
      // ✅ Return the response data so we can access the action
      return response.data;
  } catch (error) {
    toast.error("Something went wrong, Please try again");
    throw error;
  } 
}


export const removeBooking = async (id, email, token) => {
  try { 
      await api.post(`/user/removeBooking/${id}`,
        { email },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          }
        }
     ) 
  } catch (error) {
    toast.error("Something went wrong, Please try again");
    throw error;
  }
}

export const toFav = async (id, email, token) => {
  try { 
      const response = await api.post(`/user/toFav/${id}`,
        { email },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          }
        }
     );
     return response.data; // ✅ Add this return statement
  } catch (error) {
    toast.error("Something went wrong, Please try again");
    throw error;
  }
}


export const getAllFav = async (email, token) => {
  if(!token) return
  try { 
      const response = await api.post(`/user/allFav/`,
        { email },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          }
        }
     );
     return response.data["favResidenciesID"];
  } catch (error) {
    toast.error("Something went wrong, Please try again");
    throw error;
  }
}

export const getAllBookings = async (email, token) => {
  if(!token) return
  try { 
      const response = await api.post(`/user/allBookings`,
        { email },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          }
        }
     );
     return response.data["bookedVisits"];
  } catch (error) {
    toast.error("Something went wrong while fetching your booking list");
    throw error;
  }
}

// utils/api.js - Updated createResidency function
export const createResidency = async (data, token, userEmail) => {
   // Ensure userEmail is included in data
   const requestData = {
     ...data,
      userEmail
   }
   
   console.log("Creating residency with data:", requestData);

  try { 
      const response = await api.post(`/residency/create`, 
        requestData, // Pass the data as the request body
        {
          headers: {
            Authorization: `Bearer ${token}`,
          }
        }
     ); 
     
     toast.success("Property created successfully!", { position: "bottom-right" });
     return response.data;

  } catch (error) {
    console.error("Create residency error:", error.response?.data || error);
    
    // Handle specific error cases
    if (error.response?.status === 403) {
      toast.error("Access denied. Only admins can create properties.", { position: "bottom-right" });
    } else if (error.response?.status === 409) {
      toast.error("A property with this title already exists.", { position: "bottom-right" });
    } else if (error.response?.status === 404) {
      toast.error("User not found. Please try logging out and back in.", { position: "bottom-right" });
    } else if (error.response?.data?.message) {
      toast.error(error.response.data.message, { position: "bottom-right" });
    } else {
      toast.error("Something went wrong while creating the property", { position: "bottom-right" });
    }
    
    throw error;
  }
};

// Add these to your api.js

export const updateResidency = async (id, data, token, userEmail) => {
   const requestData = {
     ...data,
      userEmail
   }
   
   console.log("Updating residency with data:", requestData);

  try { 
      const response = await api.put(`/residency/update/${id}`, 
        requestData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          }
        }
     ); 
     
     toast.success("Property updated successfully!", { position: "bottom-right" });
     return response.data;

  } catch (error) {
    console.error("Update residency error:", error.response?.data || error);
    
    if (error.response?.status === 403) {
      toast.error("Access denied. Only admins can update properties.", { position: "bottom-right" });
    } else if (error.response?.status === 404) {
      toast.error("Property not found.", { position: "bottom-right" });
    } else if (error.response?.data?.message) {
      toast.error(error.response.data.message, { position: "bottom-right" });
    } else {
      toast.error("Something went wrong while updating the property", { position: "bottom-right" });
    }
    
    throw error;
  }
};

export const deleteResidency = async (id, token, userEmail) => {
  try {
    const response = await api.delete(`/residency/delete/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        'userEmail': userEmail, // 👈 send email in headers
      },
    });

    toast.success("Property deleted successfully!", { position: "bottom-right" });
    return response.data;
  } catch (error) {
    console.error("Delete residency error:", error.response?.data || error);

    if (error.response?.status === 403) {
      toast.error("Access denied. Only admins can delete properties.", { position: "bottom-right" });
    } else if (error.response?.status === 404) {
      toast.error("Property not found.", { position: "bottom-right" });
    } else if (error.response?.data?.message) {
      toast.error(error.response.data.message, { position: "bottom-right" });
    } else {
      toast.error("Something went wrong while deleting the property", { position: "bottom-right" });
    }

    throw error;
  }
};
