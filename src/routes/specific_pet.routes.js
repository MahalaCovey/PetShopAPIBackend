import { Router } from "express";

import { listSpecificPets, getSpecificPet, createSpecificPets, editSpecificPets, deleteSpecificPet } from "../controllers/specific_pet.controllers.js"

import { requireAuth } from "../middleware/auth.middleware.js";

const router = Router();
router.use(requireAuth);

router.get("/", listSpecificPets); // Shows all records in the Specific Pet table
router.get("/:id/", getSpecificPet); // Shows specified record in the Specific Pet table by ID
router.post("/", createSpecificPets); // Creates records for the Specific Pet table
router.patch("/:id/", editSpecificPets); // Edits a record in the Specific Pet table by ID
router.delete("/:id/", deleteSpecificPet) // Soft deletes record in the Specific Pet table by ID


export default router;