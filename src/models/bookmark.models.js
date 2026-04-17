import pool from "../db/connection.js";

import Bookmark from "./Bookmark.js";

// Shows all records in the Bookmark table
export async function getAllBookmarks(){
    return await Bookmark.findAll({order: [["bookmark_id", "ASC"]]});
} 

// Shows specified record in the Bookmark table by ID
export async function getBookmarkById(id){
    return await Bookmark.findByPk(id);
}

// Shows customer-specific records in the Bookmark table
export async function getBookmarksByCustomerId(customer_id) {
    return await Bookmark.findAll({
        where: { customer_id: customer_id },
        order: [["bookmark_id", "ASC"]]
    });
}

// Creates records for the Bookmark table
export async function createBookmark(specific_pet_id, customer_id){
    return await Bookmark.create({specific_pet_id, customer_id});
}

// Edits a record in the Bookmark table by ID
export async function editBookmarkById(id, specific_pet_id, customer_id) {
  const [affectedCount] = await Bookmark.update(
    {specific_pet_id: specific_pet_id, customer_id: customer_id},
    {where: { bookmark_id: id }});
  console.log("check " + affectedCount);
  console.log("In editBookmarkById");
  console.log("specific_pet_id: ", specific_pet_id);
  console.log("customer_id: ", customer_id);
  return affectedCount;
}

// Soft deletes record in the Bookmark table by ID
export async function deleteBookmarkById(id) {
  const [affectedCount] = await Bookmark.update(
    { in_use: false },
    {where: { bookmark_id: id }});
  console.log("check " + affectedCount);
  console.log("In deleteBookmarkById")
  return affectedCount;
}

// Soft deletes associated Bookmark by Customer ID
export async function deleteBookmarkByCustomerId(id) {
  const [affectedCount] = await Bookmark.update(
    { in_use: false },
    {where: { customer_id: id }});
  console.log("check " + affectedCount);
  console.log("In deleteBookmarkByCustomerId")
  return affectedCount;
}

// Soft deletes associated Bookmark by Specific Pet ID
export async function deleteBookmarkBySpecificPetId(id) {
  const [affectedCount] = await Bookmark.update(
    { in_use: false },
    {where: { specific_pet_id: id }});
  console.log("check " + affectedCount);
  console.log("In deleteBookmarkBySpecificPetId")
  return affectedCount;
}