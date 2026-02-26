import { Router } from "express";

import { listGeneralPets, getGeneralPet } from "../controllers/general_pet.controllers.js"

const router = Router();

router.get("/", listGeneralPets); // Shows all records in the General Pets table
router.get("/:id/", getGeneralPet); // Shows specified record in the General Pets table by ID

export default router;