import { Router } from "express";

import { listGeneralPets, getGeneralPet, createGeneralPets, editGeneralPets, deleteGeneralPet, listGeneralAndSpecificPets } from "../controllers/general_pet.controllers.js"

import { requireAuth } from "../middleware/auth.middleware.js";

const router = Router();
router.use(requireAuth);

router.get("/", listGeneralPets); // Shows all records in the General Pet table
router.get("/all/", listGeneralAndSpecificPets) // Shows all records in the General and Specific Pet table (relational query)
router.get("/:id/", getGeneralPet); // Shows specified record in the General Pet table by ID
router.post("/", createGeneralPets); // Creates records for the General Pet table
router.patch("/:id/", editGeneralPets); // Edits a record in the General Pet table by ID
router.delete("/:id/", deleteGeneralPet) // Soft deletes record in the General Pet table by ID

export default router;