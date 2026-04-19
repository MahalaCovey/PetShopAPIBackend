import bcrypt from "bcrypt";
import { Customer } from "../models/index.js";
import { signAccessToken } from "../utils/jwt.js"; 
import { where } from "sequelize";
import { generatePasswordResetToken, hashPasswordResetToken } from "../utils/password-reset.js";
import { Op } from "sequelize";

const SALT_ROUNDS = 10;
const RESET_TOKEN_TTL_MINUTES = 15;

// Registers a customer
export async function register({firstName, lastName, email, password, role}){

        const normalizeEmail =  email.toLowerCase();
        console.log(normalizeEmail, "Normalized email is")

        const existing = await Customer.findOne({where: {email: normalizeEmail}});
        console.log("This line is after existing")
        if (existing){
            console.log("cannot check for EXISTING ++++++++++++++++++++")
            return {ok: false, status: 409, error:"Email already registered."};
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

// Logins a customer
export async function login({email, password}){
    const normalizeEmail = email.toLowerCase();

    const customer = await Customer.findOne({where: {email: normalizeEmail}});

    if(!(customer)){
        return {ok: false, status: 401, error: "Invalid credentials."};
    }

    const match = await bcrypt.compare(password, customer.customer_password);
   
    if(!match){
        return {ok: false, status: 401, error: "Invalid credential."};
    }

    const token = signAccessToken({sub: String(customer.customer_id), email: customer.email});
    return {ok: true, data: {token, customer:{id:customer.customer_id, firstName: customer.first_name, lastName: customer.last_name, email: customer.email, role: customer.customer_role}}};
}

// Sends a reset password link to the customer
export async function forgotPassword({email}){
    const normalizeEmail = email.toLowerCase();

    const customer = await Customer.findOne({where: {email: normalizeEmail}});

    if (!customer){
        return {
            ok: true,
            data:{
                message: "If an account with that email exists, a reset link has been generated."
            },
        };
    }

    const rawToken = generatePasswordResetToken();
    const hashedToken = hashPasswordResetToken(rawToken);

    const expiresAt = new Date( Date.now() + RESET_TOKEN_TTL_MINUTES * 60 * 1000);

    customer.passwordResetTokenHash = hashedToken;
    customer.passwordResetExpiresAt = expiresAt;
    
    console.log("The token is ", rawToken);
    await customer.save();

    return {
        ok: true,
        data:{
            message:"If an account with that email exists, a reset link has been generated.",
            resetToken: rawToken, 
            expiresAt,
        }
    }
}

// Resets a customer's password
export async function resetPassword({token, newPassword}){
    const hashedToken = hashPasswordResetToken(token);

    const customer = await Customer.findOne({
        where:{
            passwordResetTokenHash: hashedToken,
            passwordResetExpiresAt: {
                [Op.gt]: new Date(),
            },
        },
    });

    if (!customer){
        return{ ok: false, status:400, error: "Invalid or expires reset token."}
    }

    customer.customer_password = await bcrypt.hash(newPassword, SALT_ROUNDS);
    customer.passwordResetTokenHash = null;
    customer.passwordResetExpiresAt = null;

    await customer.save();
    
    return{
        ok:true,
        data:{
            message: "Password has been succesfully reset.",
        }
    }
}