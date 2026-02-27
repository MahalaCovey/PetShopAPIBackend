import pool from "../db/connection.js";

import GeneralPet from "./GeneralPet.js";

export async function getAllGeneralPets(){
    return await GeneralPet.findAll({order: [["general_pet_id", "ASC"]]});
}

export async function getGeneralPetById(id){
    return await GeneralPet.findByPk(id);
}

export async function createGeneralPet(species, price, amount){
    return await GeneralPet.create({species, price, amount});
} 

export async function editGeneralPetById(id, species, price, amount){
    const [result] = await pool.query(
        "UPDATE general_pet SET species = ?, price = ?, amount = ? WHERE general_pet_id = ?;", [species, price, amount, id])
    console.log("check 1 " + JSON.stringify(result));
    return result;
}