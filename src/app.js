import express from "express";
import generalPetRoutes from "./routes/general_pets.routes.js";
import logger from "./middleware/logger.js";
import errorHandler from "./middleware/error.js";

export function createApp(){
    const app = express();
    app.use(express.json());
    
    app.use("/api/general_pets", generalPetRoutes);

    app.use(logger);
    app.use(errorHandler);

    return app
}