import express from "express";
const router = express.Router();
import { addEducation, getAllEducation, getEducation, updateEducation, deleteEducation } from "../controller/educationController.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";

router.post("/", verifyToken, allowRoles("user", "admin"), addEducation);
router.get("/", verifyToken, allowRoles("user", "admin"), getAllEducation);
router.get("/:id", verifyToken, allowRoles("user", "admin"), getEducation);
router.put("/:id", verifyToken, allowRoles("user", "admin"), updateEducation);
router.delete("/:id", verifyToken, allowRoles("user", "admin"), deleteEducation);

export default router;
