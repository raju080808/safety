import express from 'express';
import { createAdmin } from '../controllers/userAndAdminControllers/adminCreate.comtroller.ts';
const router=express.Router();
router.post("/save/admin", createAdmin);
export default router;