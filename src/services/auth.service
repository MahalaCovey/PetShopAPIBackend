import bcrypt from "bcrypt";
import { Customer } from "../models/index.js";
import { signAccessToken } from "../utils/jwt.js"; 
import { where } from "sequelize";

const SALT_ROUNDS = 10;

export async function register({fisrtName, lastName, email, password, role}){

        const normalizeEmail =  email.toLowerCase();
        console.log(normalizeEmail, "Normalizaed email is")

        const existing = await Customer.findOne({where: {customer_email: normalizeEmail}});
        console.log("This line is after existing")
        if (existing){
            console.log("cannot check for EXISTING ++++++++++++++++++++")
            return {ok: false, status: 409, error:"Email already registered"};
        }

        const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

        const customer = await Customer.create({
            customer_first_name: fisrtName, 
            customer_last_name: lastName,
            customer_email: normalizeEmail,
            customer_password: passwordHash,
            customer_role: role
        });

        const token = signAccessToken( {sub: String(user.user_id),  email: user.user_email})

        return {ok: true, data:{token, user:{id: user.user_id, name: user.user_name, role: user.user_role}}}

}

export async function login({email, password}){
    const normalizeEmail = email.toLowerCase();

    const customer = await Customer.findOne({where: {customer_email: normalizeEmail}});

    if(!(customer)){
        return {ok: false, status: 401, error:"Invalid credentials"};
    }

    const match = await bcrypt.compare(password, customer.customer_password);
   
    if(!match){
        return {ok: false, status: 401, error:"Invalid credential"};
    }

    const token = signAccessToken({sub: String(customer.customer_id), email: user.user_email});
    return {ok: true, data: {token, user:{id:customer.customer_id, firstName: customer.customer_first_name, lastName: customer.customer_last_name, email: customer.customer_email, role: customer.customer_role}}};
}