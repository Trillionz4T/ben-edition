import asyncHandler from "express-async-handler";
import { prisma } from "../config/prismaConfig.js";

// Helper: get email from Auth0 token or body
const getUserEmail = (req) => req.auth?.payload?.email || req.body?.email || req.body?.userEmail;

// CONTROLLER FUNCTIONS FOR CREATING A USER
export const createUser = asyncHandler(async (req, res) => {
  console.log("creating a user");

  const email = getUserEmail(req);
  if (!email) return res.status(400).send({ message: "Email is required" });

  const userExists = await prisma.user.findUnique({ where: { email } });

  if (!userExists) {
    const user = await prisma.user.create({
      data: { ...req.body, email }, // ensure email from token is used
    });
    res.send({ message: "User created successfully", user });
  } else {
    res.status(201).send({ message: "User already exists" });
  }
});

// CONTROLLER FUNCTION FOR BOOK / CANCEL A RESIDENCY VISIT (toggle)
export const bookVisit = asyncHandler(async (req, res) => {
  const email = getUserEmail(req);
  const { date } = req.body;
  const { id } = req.params;

  if (!email || !date) {
    return res.status(400).send({ message: "Email and date are required" });
  }

  try {
    const user = await prisma.user.findUnique({
      where: { email },
      select: { bookedVisits: true },
    });

    if (!user) return res.status(404).send({ message: "User not found" });

    const visits = user.bookedVisits || [];
    const existingIndex = visits.findIndex((visit) => visit.id === id);

    if (existingIndex !== -1) {
      // ✅ Cancel booking (remove from array)
      visits.splice(existingIndex, 1);

      await prisma.user.update({
        where: { email },
        data: { bookedVisits: { set: visits } },
      });

      return res.send({ message: "Booking canceled successfully", action: "canceled" });
    }

    // ✅ Book new visit
    await prisma.user.update({
      where: { email },
      data: {
        bookedVisits: { set: [...visits, { id, date }] },
      },
    });

    res.send({ message: "Visit booked successfully", action: "booked" });
  } catch (err) {
    console.error(err);
    res.status(500).send({ error: err.message });
  }
});

// CONTROLLER FUNCTION FOR GETTING ALL BOOKINGS OF A USER
export const getAllBookings = asyncHandler(async (req, res) => {
  const email = getUserEmail(req);
  if (!email) return res.status(400).send({ message: "Email is required" });

  try {
    const bookings = await prisma.user.findUnique({
      where: { email },
      select: { bookedVisits: true },
    });
    res.status(200).send(bookings);
  } catch (err) {
    throw new Error(err.message);
  }
});

// CONTROLLER FUNCTION FOR CANCELING A SINGLE BOOKING
export const cancelBooking = asyncHandler(async (req, res) => {
  const email = getUserEmail(req);
  const { id } = req.params;

  if (!email) return res.status(400).send({ message: "Email is required" });

  try {
    const user = await prisma.user.findUnique({
      where: { email },
      select: { bookedVisits: true },
    });

    const index = user.bookedVisits.findIndex((visit) => visit.id === id);

    if (index === -1) {
      res.status(400).send({ message: "Booking not found" });
    } else {
      user.bookedVisits.splice(index, 1);
      await prisma.user.update({
        where: { email },
        data: { bookedVisits: user.bookedVisits },
      });
      res.send({ message: "Booking canceled successfully" });
    }
  } catch (err) {
    throw new Error(err.message);
  }
});

// CONTROLLER FUNCTION FOR ADDING A RESIDENCY TO FAVORITES
export const toFav = asyncHandler(async (req, res) => {
  const email = getUserEmail(req);
  const { id } = req.params;

  if (!email) return res.status(400).send({ message: "Email is required" });

  try {
    const user = await prisma.user.findUnique({ where: { email } });

    if (user.favResidenciesID.includes(id)) {
      const updatedUser = await prisma.user.update({
        where: { email },
        data: {
          favResidenciesID: {
            set: user.favResidenciesID.filter((rid) => rid !== id),
          },
        },
      });
      return res.send({ message: "Removed from favorites", user: updatedUser });
    }

    const updatedUser = await prisma.user.update({
      where: { email },
      data: { favResidenciesID: { push: id } },
    });

    res.send({ message: "Added to favorites", user: updatedUser });
  } catch (err) {
    console.error(err);
    res.status(500).send({ error: err.message });
  }
});

// CONTROLLER FUNCTION FOR GETTING ALL FAVORITES
export const getAllFav = asyncHandler(async (req, res) => {
  const email = getUserEmail(req);
  if (!email) return res.status(400).send({ message: "Email is required" });

  try {
    const favResd = await prisma.user.findUnique({
      where: { email },
      select: { favResidenciesID: true },
    });
    res.status(200).send(favResd);
  } catch (err) {
    throw new Error(err.message);
  }
});
