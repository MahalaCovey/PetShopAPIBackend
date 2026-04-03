import { verifyAccessToken } from "../utils/jwt.js";
import { Customer } from "../models/index.js";


export async function requireAuth(req, res, next) {
    try{
        const header = req.headers.authorization || "";
        const [type, token] = header.split(" ");

        if (type !=="Bearer" || !token){
           return res.status(401).json({error: "Missing or invalid Authorization header"});
        }

        const decoded = verifyAccessToken(token);
        const customerId = Number(decoded.sub);

        const customer = await Customer.findByPk(customerId, {attributes:["customer_id", "first_name", "last_name", "email", "member_since", "in_use", "customer_role"]});
        console.log("calling middleware", customerId, decoded)
        if (!customer){
            return res.status(404).json({error:"Customer does not exist"});
        }

        req.customer = customer;

        next();
    }
    catch(err){
        return res.status(401).json({error:"Invalid Token"})
    }
}