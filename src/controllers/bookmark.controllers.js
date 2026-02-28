import { getBookmarksService } from "../services/bookmark.service.js";

// Shows all records in the Specific Pet table
export async function listBookmarks(req, res){
    const bookmarks = await getBookmarksService();
    res.json({bookmarks});
}