import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import { isAuthenticated } from "./middlewares/auth.middleware.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";
import authRouter from "./routers/auth.router.js";
import { connectDB } from "./DB/db.js";
dotenv.config();

const app = express();

const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));


app.use(cookieParser());
app.use(express.json());
connectDB()
  .then(() => {
    console.log("Database connected successfully");
    app.listen(PORT, () => console.log("Server running on port", PORT));
  })
  .catch((err) => {
    console.log("Failed to connect to database");
  })
app.get("/", isAuthenticated, (req, res, next) => {
  res.json({ status: "success", message: "Hello World!", data: {user: req.user} });
})

app.use("/api/v1/auth", authRouter);

app.use(errorMiddleware)
