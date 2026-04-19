import { Router } from "express";
import { validateBody } from "../middleware/validate.middleware.js";
import * as authController from "../controllers/auth.controller.js";

const router = Router();

router.post("/register", validateBody(["firstName", "lastName", "email", "password"]), authController.register); // Registers a "user" customer
router.post("/adminRegister", validateBody(["firstName", "lastName", "email", "password", "role"]), authController.register); // Registers an "admin" customer
router.post("/login", validateBody(["email", "password"]), authController.login); // Logins a customer
router.post("/forgot-password", validateBody(["email"]), authController.forgotPassword); // Forgot password instructions
router.post("/reset-password", validateBody(["token", "newPassword"]), authController.resetPassword); // Resets password

export default router;