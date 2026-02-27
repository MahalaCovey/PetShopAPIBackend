import * as GeneralPetModel from "../models/general_pet.models.js"

// Shows all records in the General Pet table
export async function getGeneralPetsService(){
    return await GeneralPetModel.getAllGeneralPets();
}

// Shows specified record in the General Pet table by ID
export async function getGeneralPetByIdService(id){
    return await GeneralPetModel.getGeneralPetById(id);
}

// Creates records for the General Pet table
export async function createGeneralPetsService(species, price, amount){
    if(!species || typeof species !=="string" || species.trim()===""){
        throw new error("Invalid species")
    }
    if (price == null || typeof price !== "number") {
    throw new Error("Invalid price");
    }
    if (amount == null || !Number.isInteger(amount)) {
    throw new Error("Invalid amount");
    }   
    return await GeneralPetModel.createGeneralPet(species, price, amount);
}

// Edits a record in the General Pet table by ID
export async function editGeneralPetByIdService(id, species, price, amount){
    return await GeneralPetModel.editGeneralPetById(id, species, price, amount);
}

// Soft deletes recond in the General Pet table by ID
export async function deleteGeneralPetByIdService(id){
    return await GeneralPetModel.deleteGeneralPetById(id);
}