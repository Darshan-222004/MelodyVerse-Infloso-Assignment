import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import connectDB from "./src/config/db.js";
import authRoutes from "./src/routes/authRoutes.js";
import { errorHandler } from "./src/middleware/errorHandler.js";

dotenv.config();
connectDB();

const app = express();

// ✅ FIXED CORS CONFIGURATION - Allow all localhost ports
app.use(cors({ 
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    
    // Allow all localhost ports during development
    if (origin.startsWith('http://localhost:')) {
      return callback(null, true);
    }
    
    // Allow your production domain when ready
    if (origin === process.env.CLIENT_URL) {
      return callback(null, true);
    }
    
    callback(new Error('Not allowed by CORS'));
  },
  credentials: true 
}));

app.use(express.json());
app.use(helmet());
app.use(morgan("dev"));
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100, message: "Too many requests, try again later." }));
app.use("/api/auth", authRoutes);
app.use(errorHandler);

app.listen(process.env.PORT, () => console.log(`✅ Server running on port ${process.env.PORT}`));
export default app;