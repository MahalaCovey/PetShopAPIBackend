import { Router } from "express";

import { listCustomers, getCustomer } from "../controllers/customer.controllers.js"

const router = Router();

router.get("/", listCustomers); // Shows all records in the Customer table, WORKS
router.get("/:id/", getCustomer); // Shows specified record in the Customer table by ID, WORKS
// router.post("/", createCustomers); // Creates records for the Customer table



export default router;