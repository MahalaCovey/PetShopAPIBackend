import pool from "../db/connection.js";

import Customer from "./Customer.js";

// Shows all records in the Customer table
export async function getAllCustomers(){
    return await Customer.findAll({order: [["customer_id", "ASC"]]});
}

// Shows specified record in the Customer table by ID
export async function getCustomerById(id){
    return await Customer.findByPk(id);
}