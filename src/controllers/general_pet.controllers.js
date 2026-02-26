import { getGeneralPetsService } from "../services/general_pet.service.js";

export async function listGeneralPets(req, res){
    const generalPets = await getGeneralPetsService();
    res.json({generalPets});
}