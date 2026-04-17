import { Router } from "express";

import { listCustomers, getCustomer, createCustomers, editCustomers, deleteCustomer } from "../controllers/customer.controllers.js"

import { requireAuth } from "../middleware/auth.middleware.js";

const router = Router();
router.use(requireAuth);

router.get("/", listCustomers); // Shows all records in the Customer table
router.get("/:id/", getCustomer); // Shows specified record in the Customer table by ID
router.post("/", createCustomers); // Creates records for the Customer table
router.patch("/:id/", editCustomers); // Edits a record in the Customer table by ID
router.delete("/:id/", deleteCustomer) // Soft deletes record in the Customer table by ID

export default router;