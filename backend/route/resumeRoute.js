import express from "express";
const router = express.Router();
import { addResume, getAllResume, getResume, updateResume, deleteResume } from "../controller/resumeController.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";

router.post("/", verifyToken, allowRoles("user", "admin"), addResume);
router.get("/", verifyToken, allowRoles("user", "admin"), getAllResume);
router.get("/:id", verifyToken, allowRoles("user", "admin"), getResume);
router.put("/:id", verifyToken, allowRoles("user", "admin"), updateResume);
router.delete("/:id", verifyToken, allowRoles("user", "admin"), deleteResume);

export default router;