import * as SpecificPetModel from "../models/specific_pet.models.js"

// Shows all records in the Specific Pet table
export async function getSpecificPetsService(){
    return await SpecificPetModel.getAllSpecificPets();
}

// Shows specified record in the Specific Pet table by ID
export async function getSpecificPetByIdService(id){
    return await SpecificPetModel.getSpecificPetById(id);
}