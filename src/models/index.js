import { ForeignKeyConstraintError } from "sequelize";
import  sequelize  from "../db/sequelize.js";
import  GeneralPet  from "./GeneralPet.js";
import  SpecificPet  from "./SpecificPet.js";

GeneralPet.hasMany(SpecificPet, {
  foreignKey: "general_pet_id",  
});

SpecificPet.belongsTo(GeneralPet, {
  foreignKey: "general_pet_id"
});


export {sequelize, GeneralPet, SpecificPet};