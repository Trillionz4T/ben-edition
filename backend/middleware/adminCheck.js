import asyncHandler from "express-async-handler";

const ADMIN_EMAILS = [
  "tehillahwebdev@gmail.com",
  "kirhillah.shannah@gmail.com",
  "cloutuprising916@gmail.com",
  "benfordhomescare@gmail.com"
].map(email => email.toLowerCase());

export const checkAdmin = asyncHandler(async (req, res, next) => {
  try {
    const userEmail =
      req.auth?.payload?.email || // ✅ use JWT from Auth0
      req.body?.userEmail ||
      req.query?.userEmail ||
      req.headers?.useremail; // ✅ check headers for userEmail

    console.log("Admin check - User email:", userEmail);
    console.log("Admin emails:", ADMIN_EMAILS);

    if (!userEmail) {
      return res.status(401).json({ message: "User email not found in request" });
    }

    if (!ADMIN_EMAILS.includes(userEmail.toLowerCase().trim())) {
      return res.status(403).json({ message: "Access denied. Admin privileges required." });
    }

    next();
  } catch (error) {
    console.error("Admin check error:", error);
    res.status(500).json({ message: "Server error during admin verification" });
  }
});

export default checkAdmin;
