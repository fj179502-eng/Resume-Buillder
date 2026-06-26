import express from "express";
const router=express.Router();
import { addSkill,getAllSkill,getSkill,updateSkill,deleteSkill } from "../controller/skillController.js";
import{verifyToken} from "../middleware/authMiddleware.js";
import {allowRoles} from "../middleware/roleMiddleware.js";

router.post("/",verifyToken,allowRoles("user"),addSkill);
router.get("/",verifyToken,allowRoles("user"),getAllSkill);
router.get("/:id",verifyToken,allowRoles("user"),getSkill);
router.put("/:id",verifyToken,allowRoles("user"),updateSkill);
router.delete("/:id",verifyToken,allowRoles("user"),deleteSkill);

export default router;