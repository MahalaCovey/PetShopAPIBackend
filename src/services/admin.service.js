import { GeneralPet, SpecificPet, Bookmark, Customer } from "../models/index.js";

// Retrieves all bookmarks
export async function getAllBookmarkService(){
    return await Bookmark.findAll( {order: [["bookmark_id", "ASC"]]});
}

// Retrieves all customers
export async function getAllCustomerService(){
    return await Customer.findAll({
            attributes:["customer_id", "first_name", "last_name", "email", "member_since", "in_use", "customer_role"]
        })
}

// Retrieves all general pets
export async function getAllGeneralPetService(){
    return await GeneralPet.findAll( {order: [["general_pet_id", "ASC"]]});
}

// Retrieves all specific pets
export async function getAllSpecificPetService(){
    return await SpecificPet.findAll( {order: [["specific_pet_id", "ASC"]]});
}
