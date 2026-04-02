import {Router} from "express";
import * as adminController from "../controllers/admin.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";
import { requireRole } from "../middleware/role.middleware.js";


const router = Router();

// router.use(requireAuth);
// router.use(requireRole("admin"));


router.get("/bookmarks", adminController.listAllBookmarks);
router.get("/customers", adminController.listAllCustomers);
router.get("/general_pets", adminController.listAllGeneralPets);
router.get("/specific_pets", adminController.listAllSpecificPets);

export default router;


