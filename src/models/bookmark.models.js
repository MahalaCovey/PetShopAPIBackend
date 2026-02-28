import pool from "../db/connection.js";

import Bookmark from "./Bookmark.js";

// Shows all records in the Bookmark table
export async function getAllBookmarks(){
    return await Bookmark.findAll({order: [["bookmark_id", "ASC"]]});
}