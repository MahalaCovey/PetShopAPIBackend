import pool from "../db/connection.js";

import SpecificPet from "./SpecificPet.js";

// Shows all records in the Specific Pet table
export async function getAllSpecificPets(){
    return await SpecificPet.findAll({order: [["specific_pet_id", "ASC"]]});
}

// Shows specified record in the Specific Pet table by ID
export async function getSpecificPetById(id){
    return await SpecificPet.findByPk(id);
}