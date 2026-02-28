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

// Creates records for the Customer table
export async function createCustomer(first_name, last_name, email){
    return await Customer.create({first_name, last_name, email});
}

// Edits a record in the Specific Pet table by ID
export async function editCustomerById(id, first_name, last_name, email) {
  const [affectedCount] = await Customer.update(
    {first_name: first_name, last_name: last_name, email: email},
    {where: { customer_id: id }});
  console.log("check " + affectedCount);
  console.log("In editCustomerById");
  return affectedCount;
}

// Soft deletes record in the Customer table by ID
export async function deleteCustomerById(id) {
  const [affectedCount] = await Customer.update(
    { in_use: false },
    {where: { customer_id: id }});
  console.log("check " + affectedCount);
  console.log("In deleteCustomerById")
  return affectedCount;
}