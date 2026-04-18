import { getSpecificPetByIdService, getSpecificPetsService, createSpecificPetsService, editSpecificPetByIdService, deleteSpecificPetByIdService } from "../services/specific_pet.service.js";

// Shows all records in the Specific Pet table
export async function listSpecificPets(req, res){
    const specificPets = await getSpecificPetsService();
    res.json({specificPets});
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

// Creates records for the Specific Pet table
export async function createSpecificPets(req, res){
    try{
        const {general_pet_id, name, description, sex} = req.body;
        const specificPet = await  createSpecificPetsService(general_pet_id, name, description, sex);
        res.status(201).json({message:"Created", specificPet});
    } catch(err){
        console.log("createSpecificPets log:");
        res.status(400).json({error:err.message});
    } 
}

// Edits a record in the Specific Pet table by ID
export async function editSpecificPets(req, res){
    const id = Number(req.params.id);
    const specificPet = await editSpecificPetByIdService(id, req.body.general_pet_id, req.body.name, req.body.description, req.body.sex);

    if(specificPet.affectedRows==0){
        return res.status(400).json({error : "Specific Pet not found"});
    }

    res.json({message:"Edited", specificPet});
}

// Soft deletes record in the Specific Pet table by ID
export async function deleteSpecificPet(req, res){
    const id = Number(req.params.id);
    const specificPet = await deleteSpecificPetByIdService(id);

    if(!specificPet){
        return res.status(400).json({error: "Specific pet not found"});
    }

    res.json({message:"Deleted Successfully"});
}