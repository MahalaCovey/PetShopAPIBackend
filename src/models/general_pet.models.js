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

export async function editGeneralPetById(id, species, price, amount) {
  const [affectedCount] = await GeneralPet.update(
    {species: species, price: price, amount: amount},
    {where: { general_pet_id: id }});
  console.log("check " + affectedCount);
  return affectedCount;
}

export async function deleteGeneralPetById(id) {
  const [affectedCount] = await GeneralPet.update(
    { in_use: false },
    {where: { general_pet_id: id }});
  console.log("check " + affectedCount);
  return affectedCount;
}