import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
    select: false,
  },
  accountVerified: {
    type: Boolean,
    default: false,
  },
  verificationCode: {
    type: Number,
    default: null,
    select: false,
  },
  verificationCodeExpired: {
    type: Date,
    default: null,
    select: false,
  },
  emailVerificationToken: {
    type: String,
    default: null,
    select: false,
  },
}, {timestamps: true})

export const User = mongoose.model("User", UserSchema);