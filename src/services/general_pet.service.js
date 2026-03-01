import * as GeneralPetModel from "../models/general_pet.models.js";
import { deleteSpecificPetByGeneralPetId } from "../models/specific_pet.models.js";
import { deleteSpecificPetByGeneralPetIdService, getSpecificPetByGeneralPetIdService } from "../services/specific_pet.service.js";
import { deleteBookmarkBySpecificPetIdService } from "../services/bookmark.service.js";

// Shows all records in the General Pet table
export async function getGeneralPetsService(){
    return await GeneralPetModel.getAllGeneralPets();
}

// Shows specified record in the General Pet table by ID
export async function getGeneralPetByIdService(id){
    return await GeneralPetModel.getGeneralPetById(id);
}

// Creates records for the General Pet table
export async function createGeneralPetsService(species, price){
    if(!species || typeof species !=="string" || species.trim()===""){
        throw new error("Invalid species")
    }
    if (price == null || typeof price !== "number") {
    throw new Error("Invalid price");
    }  
    return await GeneralPetModel.createGeneralPet(species, price);
}

// Edits a record in the General Pet table by ID
export async function editGeneralPetByIdService(id, species, price){
    return await GeneralPetModel.editGeneralPetById(id, species, price);
}

// Soft deletes record in the General Pet table by ID
export async function deleteGeneralPetByIdService(id){
    const specificPets = await getSpecificPetByGeneralPetIdService(id);
    console.log("getSpecificPetByGeneralPetIdService " + JSON.stringify(specificPets));

    specificPets.forEach(async specificPet => {
        await deleteBookmarkBySpecificPetIdService(specificPet.specific_pet_id);
        }   
    );

    await deleteSpecificPetByGeneralPetIdService(id);
    console.log("In deleteGeneralPetByIdService");
    console.log("ID: " + id);
    return await GeneralPetModel.deleteGeneralPetById(id);
}

// Shows all records in General Pet and Specific Pet
export async function getGeneralAndSpecificPetsService(){
    return await GeneralPetModel.getGeneralAndSpecificPets();
}