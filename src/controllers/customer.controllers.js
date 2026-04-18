import { getCustomersService, getCustomerByIdService, createCustomersService, editCustomerByIdService, deleteCustomerByIdService } from "../services/customer.service.js";

// Shows all records in the Customer table
export async function listCustomers(req, res){
    const customers = await getCustomersService();
    res.json({customers});
}

// Shows specified record in the Customer table by ID
export async function getCustomer(req, res){
    const id = Number(req.params.id);
    const customer = await getCustomerByIdService(id);

     if(!customer){
        return res.status(400).json({error: "Customer not found"});
    }

    res.json({message:"Got successfully", customer});
}

// Creates records for the Customer table
export async function createCustomers(req, res){
    try{
        const {first_name, last_name, email} = req.body;
        const customer = await  createCustomersService(first_name, last_name, email);
        res.status(201).json({message:"Created", customer});
    } catch(err){
        console.log("createCustomers log:");
        res.status(400).json({error:err.message});
    } 
}

// Edits a record in the Customer table by ID
export async function editCustomers(req, res){
    const id = Number(req.params.id);
    const customer = await editCustomerByIdService(id, req.body.first_name, req.body.last_name, req.body.email);

    if(customer.affectedRows==0){
        return res.status(400).json({error : "Customer not found"});
    }

    res.json({message:"Edited", customer});
}

// Soft deletes record in the Customer table by ID
export async function deleteCustomer(req, res){
    const id = Number(req.params.id);
    const customer = await deleteCustomerByIdService(id);

    if(!customer){
        return res.status(400).json({error: "Customer not found"});
    }

    res.json({message:"Deleted Successfully"});
}