import bcrypt from "bcrypt";
import { Customer } from "../models/index.js";
import { signAccessToken } from "../utils/jwt.js"; 

const SALT_ROUNDS = 10;

export async function register({firstName, lastName, email, password, role}){

        const normalizeEmail =  email.toLowerCase();
        console.log(normalizeEmail, "Normalized email is")

        const existing = await Customer.findOne({where: {email: normalizeEmail}});
        console.log("This line is after existing")
        if (existing){
            console.log("cannot check for EXISTING ++++++++++++++++++++")
            return {ok: false, status: 409, error:"Email already registered"};
        }

        const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

        const customer = await Customer.create({
            first_name: firstName, 
            last_name: lastName,
            email: normalizeEmail,
            customer_password: passwordHash,
            customer_role: role ?? "user"
        });

        const token = signAccessToken( {sub: String(customer.customer_id),  email: customer.email})

        return {ok: true, data:{token, customer:{id: customer.customer_id, firstName: customer.first_name, lastName: customer.last_name, email: customer.email, role: customer.customer_role}}}

}

export async function login({email, password}){
    const normalizeEmail = email.toLowerCase();

    const customer = await Customer.findOne({where: {email: normalizeEmail}});

    if(!(customer)){
        return {ok: false, status: 401, error:"Invalid credentials"};
    }

    const match = await bcrypt.compare(password, customer.customer_password);
   
    if(!match){
        return {ok: false, status: 401, error:"Invalid credential"};
    }

    const token = signAccessToken({sub: String(customer.customer_id), email: customer.email});
    return {ok: true, data: {token, customer:{id:customer.customer_id, firstName: customer.first_name, lastName: customer.last_name, email: customer.email, role: customer.customer_role}}};
}