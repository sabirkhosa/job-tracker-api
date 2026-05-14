import express from "express";

import middleware from "../middleware/auth.middleware.js";

import {
  registerUser,
  loginUser,
  getMe,
  logoutUser,
} from "../controllers/auth.controller.js";

const router = express.Router();

router.post("/register", registerUser);

router.post("/login", loginUser);

router.post("/logout", logoutUser);

router.get("/me", middleware, getMe);

// router.get("/test", () => {
//   throw new Error("Test Error");
// });

export default router;
