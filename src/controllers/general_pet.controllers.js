import { getGeneralPetsService, getGeneralPetByIdService } from "../services/general_pet.service.js";

export async function listGeneralPets(req, res){
    const generalPets = await getGeneralPetsService();
    res.json({generalPets});
}

export async function getGeneralPet(req, res){
    const id = Number(req.params.id);
    const generalPet = await getGeneralPetByIdService(id);

     if(!generalPet){
        return res.status(400).json({error: "General Pet not found"});
    }

    res.json({message:"Got successfully", generalPet});
}