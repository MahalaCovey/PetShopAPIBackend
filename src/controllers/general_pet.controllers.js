import { getGeneralPetsService, getGeneralPetByIdService, createGeneralPetsService, editGeneralPetByIdService, deleteGeneralPetByIdService } from "../services/general_pet.service.js";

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

export async function createGeneralPets(req, res){
    try{
        const {species, price, amount} = req.body;
        console.log("Price " + price)
        const generalPet = await  createGeneralPetsService(species, price, amount);
        res.status(201).json({message:"Created", generalPet});
    } catch(err){
        console.log("createGeneralPets log:");
        res.status(400).json({error:err.message});
    } 
}

export async function editGeneralPets(req, res){
    const id = Number(req.params.id);
    const generalPet = await editGeneralPetByIdService(id, req.body.species, req.body.price, req.body.amount);

    if(generalPet.affectedRows==0){
        return res.status(400).json({error : "General Pet not found"});
    }

    res.json({message:"Edited", generalPet});
}

export async function deleteGeneralPet(req, res){
    const id = Number(req.params.id);
    const todo = await deleteGeneralPetByIdService(id);

    if(!todo){
        return res.status(400).json({error: "General pet not found"});
    }

    res.json({message:"Deleted Successfully"});
}