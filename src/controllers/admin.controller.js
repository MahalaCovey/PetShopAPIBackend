// import { User, Todo } from "../models/index.js"; //controllers must exclusively call on  Services and NOT models

import * as adminService from "../services/admin.service.js"
import * as bookmarkService from "../services/bookmark.service.js"
import * as generalPetService from "../services/general_pet.service.js"
import * as specificPetService from "../services/specific_pet.service.js"

export async function listAllBookmarks(req, res, next){
    try{
        const bookmarks = await adminService.getAllBookmarkService();
        console.log(bookmarks)
        return res.status(200).json({bookmarks});
    }
    catch(error){
        next(error);
    }
}

export async function listAllCustomers(req,res,next){
    try{
        const customers = await  adminService.getAllCustomerService();
        return res.status(200).json({customers});
    }
    catch(error){
        next(error);
    }
}

export async function listAllGeneralPets(req,res,next){
    try{
        const generalPets = await  adminService.getAllGeneralPetService();
        return res.status(200).json({generalPets});
    }
    catch(error){
        next(error);
    }
}

export async function listAllSpecificPets(req,res,next){
    try{
        const specificPets = await  adminService.getAllSpecificPetService();
        return res.status(200).json({specificPets});
    }
    catch(error){
        next(error);
    }
}

export async function createBookmark(req, res, next){
    try{
        const {bookmark} = req.body;
        const bookmarks = await bookmarkService.createCustomerBookmarkService(1, bookmark); //this will have to be updated to create TOdo tied to admin user
        res.status(201).json({message:"Created", bookmarks});
    }
    catch(err){
        res.status(400).json({error: err.message});
    }
}

export async function createGeneralPet(req, res, next){
    try{
        const {generalPet} = req.body;
        const generalPets = await generalPetService.createCustomerGeneralPetService(1, generalPet); //this will have to be updated to create TOdo tied to admin user
        res.status(201).json({message:"Created", generalPets});
    }
    catch(err){
        res.status(400).json({error: err.message});
    }
}

export async function createSpecificPet(req, res, next){
    try{
        const {specificPet} = req.body;
        const specificPets = await specificPetService.createCustomerSpecificPetService(1, specificPet); //this will have to be updated to create TOdo tied to admin user
        res.status(201).json({message:"Created", specificPets});
    }
    catch(err){
        res.status(400).json({error: err.message});
    }
}

// TODO reset customer password
// TODO update customer record