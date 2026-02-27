import express from "express";
import generalPetRoutes from "./routes/general_pet.routes.js";
import specificPetRoutes from "./routes/specific_pet.routes.js";
import logger from "./middleware/logger.js";
import errorHandler from "./middleware/error.js";

export function createApp(){
    const app = express();
    app.use(express.json());
    
    app.use("/api/general_pets", generalPetRoutes);
    app.use("/api/specific_pets", specificPetRoutes);

    app.use(logger);
    app.use(errorHandler);

    return app
}