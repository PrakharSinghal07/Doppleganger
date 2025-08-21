import { ErrorHandler } from "./error.middleware.js";
import jwt from 'jsonwebtoken'
export const isAuthenticated = ((req, res, next) => {
  try {
    const { token } = req.cookies;
    if (!token) {
      return next(new ErrorHandler("Unauthorized", 401));
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {

  }
})  