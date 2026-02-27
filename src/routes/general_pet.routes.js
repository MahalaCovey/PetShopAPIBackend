import { Router } from "express";

import { listGeneralPets, getGeneralPet, createGeneralPets, editGeneralPets, deleteGeneralPet } from "../controllers/general_pet.controllers.js"

const router = Router();

router.get("/", listGeneralPets); // Shows all records in the General Pet table
router.get("/:id/", getGeneralPet); // Shows specified record in the General Pet table by ID
router.post("/", createGeneralPets); // Creates records for the General Pet table
router.patch("/:id/", editGeneralPets); // Edits a record in the General Pet table by ID
router.delete("/:id/", deleteGeneralPet) // Soft deletes recond in the General Pet table by ID

export default router;