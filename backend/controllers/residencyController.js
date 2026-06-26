// controllers/residencyController.js
import asyncHandler from "express-async-handler";
import { prisma } from "../config/prismaConfig.js";

//CONTROLLER FUNCTIONS FOR CREATING A RESIDENCY
export const createResidency = asyncHandler(async (req, res) => {
   const { title, description, price, address, country, city, facilities, image, images, userEmail, propertyType } = req.body.data || req.body;


   console.log("Creating residency for user:", userEmail);
   console.log("Request body:", req.body.data || req.body);
   
   // Validate required fields
   if (!title || !price || !address || !country || !city || !userEmail) {
      return res.status(400).json({
         message: "Missing required fields: title, price, address, country, city, userEmail"
      });
   }

   // Handle both single image (legacy) and multiple images
   let propertyImages = [];
   if (images && Array.isArray(images)) {
      propertyImages = images;
   } else if (image) {
      propertyImages = [image];
   }

   if (propertyImages.length === 0) {
      return res.status(400).json({
         message: "At least one image is required"
      });
   }

   try {
      // Check if user exists first
      const userExists = await prisma.user.findUnique({
         where: { email: userEmail }
      });

      if (!userExists) {
         return res.status(404).json({
            message: "User not found. Please register first."
         });
      }

      const residency = await prisma.residency.create({
         data: {
            title,
            description,
            price: parseFloat(price), // Ensure price is a number
            address,
            country,
            city,
            facilities,
            image: propertyImages[0], // Keep main image for backward compatibility
            images: propertyImages, // Store all images
            propertyType,
            owner: {
               connect: {
                  email: userEmail,
               },
            },
         },
      });

      console.log("Residency created successfully:", residency.id);

      res.status(201).send({
         message: "Residency created successfully",
         residency,
      });
   } catch (err) {
        console.error("Error creating residency:", err);
        
        if(err.code === 'P2002'){
            return res.status(409).json({
               message: "A residency with this title already exists"
            });
        }
        
        res.status(500).json({
           message: "Failed to create residency",
           error: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
        });
   }
});

//CONTROLLER FUNCTIONS FOR GET ALL RESIDENCIES
export const getAllResidencies = asyncHandler(async (req, res) => {
   try {
      const residencies = await prisma.residency.findMany({
          orderBy: {
            createdAt: 'desc',
          },
      });
      res.send(residencies);
   } catch (err) {
      console.error("Error fetching residencies:", err);
      res.status(500).json({
         message: "Failed to fetch residencies"
      });
   }
});

//CONTROLLER FUNCTIONS FOR GET A RESIDENCY BY ID
export const getResidency = asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!id) {
       return res.status(400).json({
          message: "Residency ID is required"
       });
    }

    try {
        const residency = await prisma.residency.findUnique({
            where: {
                id,
            },
        });

        if (!residency) {
           return res.status(404).json({
              message: "Residency not found"
           });
        }

        res.send(residency);
    } catch (err) {
        console.error("Error fetching residency:", err);
        res.status(500).json({
           message: "Failed to fetch residency"
        });
    }
});

// Add these to your residencyController.js

// UPDATE RESIDENCY
export const updateResidency = asyncHandler(async (req, res) => {
   const { id } = req.params;
   const { title, description, price, address, country, city, facilities, image, images, propertyType } = req.body;


   console.log("Updating residency:", id, "for user:", userEmail);
   
   if (!id) {
      return res.status(400).json({
         message: "Residency ID is required"
      });
   }

   try {
      // Check if residency exists and belongs to the user
      const existingResidency = await prisma.residency.findUnique({
         where: { id }
      });

      if (!existingResidency) {
         return res.status(404).json({
            message: "Residency not found"
         });
      }

      // Handle images - use new images if provided, otherwise keep existing
      let propertyImages = [];
      if (images && Array.isArray(images)) {
         propertyImages = images;
      } else if (image) {
         propertyImages = [image];
      } else if (existingResidency.images) {
         propertyImages = existingResidency.images;
      } else if (existingResidency.image) {
         propertyImages = [existingResidency.image];
      }

      const updatedResidency = await prisma.residency.update({
         where: { id },
         data: {
            ...(title && { title }),
            ...(description && { description }),
            ...(price && { price: parseFloat(price) }),
            ...(address && { address }),
            ...(country && { country }),
            ...(city && { city }),
            ...(facilities && { facilities }),
            ...(propertyImages.length > 0 && { 
               image: propertyImages[0],
               images: propertyImages 
            }),
            ...(propertyType && { propertyType }),
            owner: existingResidency.owner.connect({
               email: userEmail
            }),
         },
      });

      console.log("Residency updated successfully:", updatedResidency.id);

      res.send({
         message: "Residency updated successfully",
         residency: updatedResidency,
      });
   } catch (err) {
      console.error("Error updating residency:", err);
      
      if (err.code === 'P2002') {
         return res.status(409).json({
            message: "A residency with this address already exists for this user"
         });
      }
      
      res.status(500).json({
         message: "Failed to update residency",
         error: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
      });
   }
});

// DELETE RESIDENCY
export const deleteResidency = asyncHandler(async (req, res) => {
   const { id } = req.params;

   console.log("Deleting residency:", id);

   if (!id) {
      return res.status(400).json({
         message: "Residency ID is required"
      });
   }

   try {
      const existingResidency = await prisma.residency.findUnique({
         where: { id }
      });

      if (!existingResidency) {
         return res.status(404).json({
            message: "Residency not found"
         });
      }

      await prisma.residency.delete({
         where: { id }
      });

      console.log("Residency deleted successfully:", id);

      res.send({
         message: "Residency deleted successfully"
      });
   } catch (err) {
      console.error("Error deleting residency:", err);
      res.status(500).json({
         message: "Failed to delete residency",
         error: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
      });
   }
});