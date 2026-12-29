import express from "express";

import {
  createProfile,
  getProfile
} from "../controllers/userController.js";

import { verifyToken } from "../middleware/verifyToken.js";

const router = express.Router();

router.post(
  "/profile",
  verifyToken,
  createProfile
);

router.get(
  "/profile",
  verifyToken,
  getProfile
);

export default router;