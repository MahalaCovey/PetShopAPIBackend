import { Router } from "express";

import { listSpecificPets } from "../controllers/specific_pet.controllers.js"

const router = Router();

router.get("/", listSpecificPets); // Shows all records in the Specific Pets table

export default router;