import {Router} from "express";
import * as adminController from "../controllers/admin.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";
import { requireRole } from "../middleware/role.middleware.js";


const router = Router();

router.use(requireAuth);
router.use(requireRole("admin"));

router.get("/bookmarks", adminController.listAllBookmarks); // Lists all bookmarks in the Bookmark table
router.get("/customers", adminController.listAllCustomers); // Lists all customers in the Customer table
router.get("/general_pets", adminController.listAllGeneralPets); // Lists all general pets in the General Pet table
router.get("/specific_pets", adminController.listAllSpecificPets); // Lists all specific pets in the Specific Pet table

export default router;


