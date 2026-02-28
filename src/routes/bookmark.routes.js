import { Router } from "express";

import { listBookmarks } from "../controllers/bookmark.controllers.js"

const router = Router();

router.get("/", listBookmarks); // Shows all records in the Bookmark table, WORKS

export default router;