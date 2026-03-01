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

// Creates records for the Specific Pet table
export async function createSpecificPet(general_pet_id, name, description, sex){
    return await SpecificPet.create({general_pet_id, name, description, sex});
}

// Edits a record in the Specific Pet table by ID
export async function editSpecificPetById(id, general_pet_id, name, description, sex) {
  const [affectedCount] = await SpecificPet.update(
    {general_pet_id: general_pet_id, name: name, description: description, sex: sex},
    {where: { specific_pet_id: id }});
  console.log("check " + affectedCount);
  console.log("In editSpecificPetById");
  return affectedCount;
}

// Soft deletes record in the Specific Pet table by ID
export async function deleteSpecificPetById(id) {
  const [affectedCount] = await SpecificPet.update(
    { in_use: false },
    {where: { specific_pet_id: id }});
  console.log("check " + affectedCount);
  console.log("In deleteSpecificPetById")
  return affectedCount;
}

// Soft deletes associated Specific Pet by General Pet ID
export async function deleteSpecificPetByGeneralPetId(id) {
  const [affectedCount] = await SpecificPet.update(
    { in_use: false },
    {where: { general_pet_id: id }});
  console.log("check " + affectedCount);
  console.log("In deleteSpecificPetByGeneralPetId")
  return affectedCount;
}

// Shows associated Specific Pet by General Pet ID
export async function getSpecificPetByGeneralPetId(id) {
  return await SpecificPet.findAll(
  {where: { general_pet_id: id }});
}