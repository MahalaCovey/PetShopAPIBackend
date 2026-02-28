import * as BookmarkModel from "../models/bookmark.models.js"

// Shows all records in the Bookmark table
export async function getBookmarksService(){
    return await BookmarkModel.getAllBookmarks();
}