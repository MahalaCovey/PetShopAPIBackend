import pool from "../db/connection.js";

import SpecificPet from "./SpecificPet.js";

export async function getAllSpecificPets(){
    return await SpecificPet.findAll({order: [["specific_pet_id", "ASC"]]});
}

export async function getSpecificPetById(id){
    return await SpecificPet.findByPk(id);
}