import { Router } from "express";

import { listCustomers } from "../controllers/customer.controllers.js"

const router = Router();

router.get("/", listCustomers); // Shows all records in the Customer table, WORKS

export default router;