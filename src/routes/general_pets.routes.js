import { Router } from "express";

import { listGeneralPets } from "../controllers/general_pets.controllers.js"

const router = Router();

router.get("/", listGeneralPets); // Shows all records in the General Pets table

export default router;