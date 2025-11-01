import jwt from "jsonwebtoken";
import sendResponse from "../utils/sendResponse.js";

export default function authMiddleware(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return sendResponse(res, 401, false, "Unauthorized");

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (error) {
    return sendResponse(res, 401, false, "Invalid token");
  }
}
