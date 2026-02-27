import { getSpecificPetByIdService, getSpecificPetsService } from "../services/specific_pet.service.js";

// Shows all records in the Specific Pet table
export async function listSpecificPets(req, res){
    const generalPets = await getSpecificPetsService();
    res.json({generalPets});
}

// Shows specified record in the Specific Pet table by ID
export async function getSpecificPet(req, res){
    const id = Number(req.params.id);
    const specificPet = await getSpecificPetByIdService(id);

     if(!specificPet){
        return res.status(400).json({error: "Specific Pet not found"});
    }

    res.json({message:"Got successfully", specificPet});
}