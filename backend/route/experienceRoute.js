import express from "express";
const router=express.Router();
import { addExperience,getAllExperience,getExperience,updateExperience,deleteExperience } from "../controller/experienceController.js";
import{verifyToken} from "../middleware/authMiddleware.js";
import {allowRoles} from "../middleware/roleMiddleware.js";

router.post("/",verifyToken,allowRoles("user"),addExperience);
router.get("/",verifyToken,allowRoles("user"),getAllExperience);
router.get("/:id",verifyToken,allowRoles("user"),getExperience);
router.put("/:id",verifyToken,allowRoles("user"),updateExperience);
router.delete("/:id",verifyToken,allowRoles("user"),deleteExperience);

export default router;