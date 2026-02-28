import * as CustomerModel from "../models/customer.models.js"

// Shows all records in the Customer table
export async function getCustomersService(){
    return await CustomerModel.getAllCustomers();
}

// Shows specified record in the Customer table by ID
export async function getCustomerByIdService(id){
    return await CustomerModel.getCustomerById(id);
}


