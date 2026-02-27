import * as SpecificPetModel from "../models/specific_pet.models.js"

export async function getSpecificPetsService(){
    return await SpecificPetModel.getAllSpecificPets();
}
