import * as SpecificPetModel from "../models/specific_pet.models.js"
import { deleteSpecificPetByGeneralPetId } from "../models/specific_pet.models.js";

// Shows all records in the Specific Pet table
export async function getSpecificPetsService(){
    return await SpecificPetModel.getAllSpecificPets();
}

// Shows specified record in the Specific Pet table by ID
export async function getSpecificPetByIdService(id){
    return await SpecificPetModel.getSpecificPetById(id);
}

// Creates records for the Specific Pet table
export async function createSpecificPetsService(general_pet_id, name, description, sex){
    if (!general_pet_id || typeof general_pet_id !== "number" || general_pet_id <= 0) {
        throw new Error("Invalid general_pet_id");
    }
    if(!name || typeof name !=="string" || name.trim()===""){
        throw new error("Invalid name")
    }
      if(!description || typeof description !=="string" || description.trim()===""){
        throw new error("Invalid description")
    }
      if(!sex || typeof sex !=="string" || sex.trim()===""){
        throw new error("Invalid name")
    }
    return await SpecificPetModel.createSpecificPet(general_pet_id, name, description, sex);
}

// Edits a record in the Specific Pet table by ID
export async function editSpecificPetByIdService(id, general_pet_id, name, description, sex){
    return await SpecificPetModel.editSpecificPetById(id, general_pet_id, name, description, sex);
}

// Soft deletes record in the Specific Pet table by ID
export async function deleteSpecificPetByIdService(id){
    return await SpecificPetModel.deleteSpecificPetById(id);
}

// Soft deletes record in the Specific Pet table by General Pet ID
export async function deleteSpecificPetByGeneralPetIdService(id){
    console.log("In deleteSpecificPetByGeneralPetIdService")
    return await SpecificPetModel.deleteSpecificPetByGeneralPetId(id);
}

// Shows records in the Specific Pet table by General Pet ID
export async function getSpecificPetByGeneralPetIdService(id){
    console.log("In getSpecificPetByGeneralPetIdService")
    return await SpecificPetModel.getSpecificPetByGeneralPetId(id);
}
