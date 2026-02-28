import { Router } from "express";

import { listBookmarks, getBookmark, createBookmarks, editBookmarks, deleteBookmark } from "../controllers/bookmark.controllers.js"

const router = Router();

router.get("/", listBookmarks); // Shows all records in the Bookmark table, WORKS
router.get("/:id/", getBookmark); // Shows specified record in the Specific Pet table by ID, WORKS
router.post("/", createBookmarks); // Creates records for the Bookmark table, WORKS
router.patch("/:id/", editBookmarks); // Edits a record in the Bookmark table by ID
router.delete("/:id/", deleteBookmark) // Soft deletes record in the Bookmark table by ID

export default router;