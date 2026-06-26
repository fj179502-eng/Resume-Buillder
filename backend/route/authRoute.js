import express from "express";
const router = express.Router();
import { register, login, getuser, getAllUsers } from "../controller/authController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

router.post("/register", register);
router.post("/login", login);
router.get("/user/me", verifyToken, getuser);
router.get("/users", verifyToken, getAllUsers);

export default router;