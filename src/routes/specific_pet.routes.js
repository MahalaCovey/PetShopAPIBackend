import { Router } from "express";

import { listSpecificPets, getSpecificPet } from "../controllers/specific_pet.controllers.js"

const router = Router();

router.get("/", listSpecificPets); // Shows all records in the Specific Pet table, WORKS
router.get("/:id/", getSpecificPet); // Shows specified record in the Specific Pet table by ID, WORKS

export default router;