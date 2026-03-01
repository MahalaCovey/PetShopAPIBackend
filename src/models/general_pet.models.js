import pool from "../db/connection.js";

import {GeneralPet, SpecificPet} from "./index.js";

// Shows all records in the General Pet table
export async function getAllGeneralPets(){
    return await GeneralPet.findAll({order: [["general_pet_id", "ASC"]]});
}

// Shows specified record in the General Pet table by ID
export async function getGeneralPetById(id){
    return await GeneralPet.findByPk(id);
}

// Creates records for the General Pet table
export async function createGeneralPet(species, price){
    return await GeneralPet.create({species, price});
} 

// Edits a record in the General Pet table by ID
export async function editGeneralPetById(id, species, price) {
  const [affectedCount] = await GeneralPet.update(
    {species: species, price: price},
    {where: { general_pet_id: id }});
  console.log("check " + affectedCount);
  console.log("In editGeneralPetById")
  return affectedCount;
}

// Soft deletes record in the General Pet table by ID
export async function deleteGeneralPetById(id) {
  const [affectedCount] = await GeneralPet.update(
    { in_use: false },
    {where: { general_pet_id: id }});
  console.log("check " + affectedCount);
  console.log("In deleteGeneralPetById")
  return affectedCount;
}

// Shows all records in General Pet and Specific Pet
export async function getGeneralAndSpecificPets(){
  return await GeneralPet.findAll({
  include: [SpecificPet],
  order: [["general_pet_id", "ASC"]]
});

};