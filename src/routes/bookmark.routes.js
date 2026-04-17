import { Router } from "express";

import { listBookmarks, getBookmark, createBookmarks, editBookmarks, deleteBookmark, listAllBookmarks } from "../controllers/bookmark.controllers.js"

import { requireAuth } from "../middleware/auth.middleware.js";

const router = Router();
router.use(requireAuth);

router.get("/all/", listAllBookmarks); // Shows all records in the Bookmark table
router.get("/", listBookmarks); // Shows customer-specific records in the Bookmark table
router.get("/:id/", getBookmark); // Shows specified record in the Specific Pet table by ID
router.post("/", createBookmarks); // Creates records for the Bookmark table
router.patch("/:id/", editBookmarks); // Edits a record in the Bookmark table by ID
router.delete("/:id/", deleteBookmark) // Soft deletes record in the Bookmark table by ID

export default router;