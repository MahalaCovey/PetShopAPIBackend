import { getGeneralPetsService, getGeneralPetByIdService, createGeneralPetsService, editGeneralPetByIdService, deleteGeneralPetByIdService, getGeneralAndSpecificPetsService } from "../services/general_pet.service.js";

// Shows all records in the General Pet table
export async function listGeneralPets(req, res){
    const generalPets = await getGeneralPetsService();
    res.json({generalPets});
}

// Shows specified record in the General Pet table by ID
export async function getGeneralPet(req, res){
    const id = Number(req.params.id);
    const generalPet = await getGeneralPetByIdService(id);

     if(!generalPet){
        return res.status(400).json({error: "General Pet not found"});
    }

    res.json({message:"Got successfully", generalPet});
}

// Creates records for the General Pet table
export async function createGeneralPets(req, res){
    try{
        const {species, price} = req.body;
        console.log("Price " + price)
        const generalPet = await  createGeneralPetsService(species, price);
        res.status(201).json({message:"Created", generalPet});
    } catch(err){
        console.log("createGeneralPets log:");
        res.status(400).json({error:err.message});
    } 
}

// Edits a record in the General Pet table by ID
export async function editGeneralPets(req, res){
    const id = Number(req.params.id);
    const generalPet = await editGeneralPetByIdService(id, req.body.species, req.body.price);

    if(generalPet.affectedRows==0){
        return res.status(400).json({error : "General Pet not found"});
    }

    res.json({message:"Edited", generalPet});
}

// Soft deletes record in the General Pet table by ID
export async function deleteGeneralPet(req, res){
    const id = Number(req.params.id);
    const generalPet = await deleteGeneralPetByIdService(id);

    if(!generalPet){
        return res.status(400).json({error: "General pet not found"});
    }

    res.json({message:"Deleted Successfully"});
}

// Shows all records in General Pet and Specific Pet
export async function listGeneralAndSpecificPets(req, res){
    const generalAndSpecificPets = await getGeneralAndSpecificPetsService();
    res.json({generalAndSpecificPets});
}