import { getBookmarksService, getBookmarkByIdService, createBookmarksService, editBookmarkByIdService, deleteBookmarkByIdService, listBookmarksService } from "../services/bookmark.service.js";

// Shows customer-specific records in the Bookmark table
export async function listBookmarks(req, res, next){
    try {
        const bookmarks = await listBookmarksService(req.customer);
        res.json({count: bookmarks.length, bookmarks});
    } catch (error) {
        next(error);
    }
}

// Shows all records in the Bookmark table
export async function listAllBookmarks(req, res){
    const bookmarks = await getBookmarksService();
    res.json({bookmarks});
}

// Shows specified record in the Boomark table by ID
export async function getBookmark(req, res){
    const id = Number(req.params.id);
    const bookmark = await getBookmarkByIdService(id);

     if(!bookmark){
        return res.status(400).json({error: "Bookmark not found"});
    }

    res.json({message:"Got successfully", bookmark});
}

// Creates records for the Bookmark table
export async function createBookmarks(req, res){
    try{
        const {specific_pet_id, customer_id} = req.body;
        const bookmark = await  createBookmarksService(specific_pet_id, customer_id);
        res.status(201).json({message:"Created", bookmark});
    } catch(err){
        console.log("createBookmarks log:");
        res.status(400).json({error:err.message});
    } 
}

// Edits a record in the Bookmark table by ID
export async function editBookmarks(req, res){
    const id = Number(req.params.id);
    const bookmark = await editBookmarkByIdService(id, req.body.specific_pet_id, req.body.customer_id);

    if(bookmark.affectedRows==0){
        return res.status(400).json({error : "Bookmark not found"});
    }

    res.json({message:"Edited", bookmark});
}

// Soft deletes record in the Bookmark table by ID
export async function deleteBookmark(req, res){
    const id = Number(req.params.id);
    const bookmark = await deleteBookmarkByIdService(id);

    if(!bookmark){
        return res.status(400).json({error: "Bookmark not found"});
    }

    res.json({message:"Deleted Successfully"});
}