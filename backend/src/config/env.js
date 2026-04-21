import dotenv from "dotenv";

dotenv.config();

const defaultOrigins = [
  "http://localhost:8082",
  "http://localhost:5173",
  "http://localhost:3000",
  "http://127.0.0.1:8082",
  "http://127.0.0.1:5173",
  "http://127.0.0.1:3000",
];

export const env = {
  port: Number(process.env.PORT || 4000),
  mongoUri: process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/samaaj",
  jwtSecret: process.env.JWT_SECRET || "dev-secret-change-me",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
  allowedOrigins: process.env.FRONTEND_ORIGIN
    ? process.env.FRONTEND_ORIGIN.split(",").map((origin) => origin.trim()).filter(Boolean)
    : defaultOrigins,
};
