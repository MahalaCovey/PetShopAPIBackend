import * as GeneralPetModel from "../models/general_pets.models.js"

export async function getGeneralPetsService(){
    return await GeneralPetModel.getAllGeneralPets();
}