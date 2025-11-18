// Import dependencies
import express from "express";
import dotenv from "dotenv";
dotenv.config();
import cors from "cors"

import cookieParser from "cookie-parser";
import{ main } from "./utils/DBConnect.js"
import authRouter from "./routes/auth.js";


// Create an Express app
const app = express();

// Middleware to parse JSON
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: ["http://localhost:5173", "https://your-production-frontend.com"],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
})
)


app.use("/auth" , authRouter)

// Basic test route
app.get("/", (req, res) => {
  res.send("Server is running successfully 🚀");
});

// Define port
const PORT = process.env.PORT || 5000;

// Start the server
app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
  main();
});
