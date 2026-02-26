import { getGeneralPetsService } from "../services/general_pets.service.js";

export async function listGeneralPets(req, res){
    const generalPets = await getGeneralPetsService();
    res.json({generalPets});
}