import * as BookmarkModel from "../models/bookmark.models.js"

// Shows customer-specific records in the Bookmark table
export async function listBookmarksService(customer){
    if (customer.customer_role === "admin"){
        return await BookmarkModel.getAllBookmarks(); //Bookmark.findAll({ order: ["bookmark_id", "ASC"]});
    }

    return await BookmarkModel.getBookmarksByCustomerId(customer.customer_id);
    // return Bookmark.findAll({
    //     where: {customer_id: customer},
    //     order: [["bookmark_id", "ASC"]]
    // })
}

// Shows all records in the Bookmark table
export async function getBookmarksService(){
    return await BookmarkModel.getAllBookmarks();
}

// Shows specified record in the Bookmark table by ID
export async function getBookmarkByIdService(id){
    return await BookmarkModel.getBookmarkById(id);
}

// Creates records for the Bookmark table
export async function createBookmarksService(specific_pet_id, customer_id){
    if (!specific_pet_id || typeof specific_pet_id !== "number" || specific_pet_id <= 0) {
        throw new Error("Invalid specific_pet_id");
    }
    if (!customer_id || typeof customer_id !== "number" || customer_id <= 0) {
        throw new Error("Invalid customer_id");
    }
    return await BookmarkModel.createBookmark(specific_pet_id, customer_id);
}

// Edits a record in the Bookmark table by ID
export async function editBookmarkByIdService(id, specific_pet_id, customer_id){
    return await BookmarkModel.editBookmarkById(id, specific_pet_id, customer_id);
}

// Soft deletes record in the Bookmark table by ID
export async function deleteBookmarkByIdService(id){
    return await BookmarkModel.deleteBookmarkById(id);
}

// Soft deletes record in the Bookmark table by Customer ID
export async function deleteBookmarkByCustomerIdService(id){
    return await BookmarkModel.deleteBookmarkByCustomerId(id);
}

// Soft deletes record in the Bookmark table by Specific Pet ID
export async function deleteBookmarkBySpecificPetIdService(id){
    return await BookmarkModel.deleteBookmarkBySpecificPetId(id);
}