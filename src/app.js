import express from "express";
import generalPetRoutes from "./routes/general_pet.routes.js";
import specificPetRoutes from "./routes/specific_pet.routes.js";
import customerRoutes from "./routes/customer.routes.js";
import bookmarkRoutes from "./routes/bookmark.routes.js";
import logger from "./middleware/logger.js";
import errorHandler from "./middleware/error.js";
import authRoutes from "./routes/auth.routes.js";
import adminRoutes from "./routes/admin.routes.js"
import logger from "./middleware/logger.js";
import errorHandler from "./middleware/error.js";
import cors from "cors";

export function createApp(){
    const app = express();
    app.use(cors());
    app.use(express.json());
    
    app.use("/api/general_pets", generalPetRoutes);
    app.use("/api/specific_pets", specificPetRoutes);
    app.use("/api/customers", customerRoutes);
    app.use("/api/bookmarks", bookmarkRoutes);
    app.use("/api/auth", authRoutes );
    app.use("/api/admin", adminRoutes);

    
    app.use(logger);
    app.use(errorHandler);

    return app
}