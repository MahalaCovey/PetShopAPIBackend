import { getSpecificPetsService } from "../services/specific_pet.service.js";

export async function listSpecificPets(req, res){
    const generalPets = await getSpecificPetsService();
    res.json({generalPets});
}