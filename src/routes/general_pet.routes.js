import { Router } from "express";

import { listGeneralPets, getGeneralPet, createGeneralPets, editGeneralPets } from "../controllers/general_pet.controllers.js"

const router = Router();

router.get("/", listGeneralPets); // Shows all records in the General Pets table, WORKS
router.get("/:id/", getGeneralPet); // Shows specified record in the General Pets table by ID, WORKS
router.post("/", createGeneralPets); // Creates records for the General Pets table, WORKS
router.patch("/:id/", editGeneralPets); // Edits a record in the General Pets table by ID, WORKS

export default router;