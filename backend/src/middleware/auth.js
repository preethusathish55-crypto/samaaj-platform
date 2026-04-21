import { verifyToken } from "../utils/auth.js";
import { User } from "../models/User.js";
import { asyncHandler } from "../utils/async-handler.js";

function getTokenFromHeader(req) {
  const authHeader = req.headers.authorization || "";
  if (!authHeader.startsWith("Bearer ")) return null;
  return authHeader.slice(7);
}

export const requireAuth = asyncHandler(async (req, _res, next) => {
  const token = getTokenFromHeader(req);
  if (!token) {
    const error = new Error("Authentication required");
    error.statusCode = 401;
    throw error;
  }

  let payload;
  try {
    payload = verifyToken(token);
  } catch {
    const error = new Error("Invalid or expired token");
    error.statusCode = 401;
    throw error;
  }

  const user = await User.findById(payload.sub);
  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 401;
    throw error;
  }

  req.user = user;
  next();
});
