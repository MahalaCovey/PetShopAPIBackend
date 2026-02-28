import { getCustomersService } from "../services/customer.service.js";

// Shows all records in the Customer table
export async function listCustomers(req, res){
    const customers = await getCustomersService();
    res.json({customers});
}