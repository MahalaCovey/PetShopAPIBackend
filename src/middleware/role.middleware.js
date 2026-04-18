// Enforces a customer role
export function requireRole(...allowedRoles){
    return (req, res, next) =>{
        if(!req.customer){
            return res.status(401).json({
                message:"Unauthorized",
            });
        }
        if (!allowedRoles.includes(req.customer.customer_role)){
            return res.status(403).json({
                message:"Forbidden: insufficient permissions",
            });
        }
         next();
    };
   
}