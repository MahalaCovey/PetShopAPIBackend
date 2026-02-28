import * as CustomerModel from "../models/customer.models.js"

// Shows all records in the Customer table
export async function getCustomersService(){
    return await CustomerModel.getAllCustomers();
}