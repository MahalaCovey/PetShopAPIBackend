import * as CustomerModel from "../models/customer.models.js"
import { deleteBookmarkByCustomerIdService } from "../services/bookmark.service.js";


// Shows all records in the Customer table
export async function getCustomersService(){
    return await CustomerModel.getAllCustomers();
}

// Shows specified record in the Customer table by ID
export async function getCustomerByIdService(id){
    return await CustomerModel.getCustomerById(id);
}

// Creates records for the Customer table
export async function createCustomersService(first_name, last_name, email){
      if(!first_name || typeof first_name !=="string" || first_name.trim()===""){
        throw new error("Invalid first name")
    }
      if(!last_name || typeof last_name !=="string" || last_name.trim()===""){
        throw new error("Invalid last name")
    }
      if(!email || typeof email !=="string" || email.trim()===""){
        throw new error("Invalid email")
    }
    return await CustomerModel.createCustomer(first_name, last_name, email);
}

// Edits a record in the Customer table by ID
export async function editCustomerByIdService(id, first_name, last_name, email){
    return await CustomerModel.editCustomerById(id, first_name, last_name, email);
}

// Soft deletes record in the Customer table by ID
export async function deleteCustomerByIdService(id){
    await deleteBookmarkByCustomerIdService(id);
    return await CustomerModel.deleteCustomerById(id);
}