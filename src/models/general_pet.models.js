import pool from "../db/connection.js";

import GeneralPet from "./GeneralPet.js";

export async function getAllGeneralPets(){
    return await GeneralPet.findAll({order: [["general_pet_id", "ASC"]]});
}

export async function getGeneralPetById(id){
    return await GeneralPet.findByPk(id);
}
