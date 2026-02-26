import * as GeneralPetModel from "../models/general_pet.models.js"

export async function getGeneralPetsService(){
    return await GeneralPetModel.getAllGeneralPets();
}