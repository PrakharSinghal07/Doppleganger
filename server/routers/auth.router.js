import express from "express";
import bcrypt from "bcrypt";
import { User } from "../models/User.model.js";
import { ErrorHandler } from "../middlewares/error.middleware.js"
import jwt from 'jsonwebtoken';
const router = express.Router();

router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return next(new ErrorHandler('Please enter email address and password', 400));
    }

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return next(new ErrorHandler('User not found', 404));
    }
    console.log(user)
    const matched = await bcrypt.compare(password, user.password);
    if (!matched) {
      return next(new ErrorHandler("Invalid email or password", 400));
    }
    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000
    });
    // If you want, you can also generate JWT here for session
    return res.status(200).json({
      success: true,
      data: {
        user: {
          _id: user._id,
          email: user.email,
          name: user.name
        }
      }
    });


  } catch (err) {
    next(err); // send unexpected errors to error middleware
  }
});

export default router;
