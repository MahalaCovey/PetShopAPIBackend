import { ForeignKeyConstraintError } from "sequelize";
import sequelize from "../db/sequelize.js";
import GeneralPet from "./GeneralPet.js";
import SpecificPet from "./SpecificPet.js";
import Bookmark from "./Bookmark.js";
import Customer from "./Customer.js";

GeneralPet.hasMany(SpecificPet, {
  foreignKey: "general_pet_id",
});
SpecificPet.belongsTo(GeneralPet, {
  foreignKey: "general_pet_id",
});

SpecificPet.hasMany(Bookmark, {
  foreignKey: "specific_pet_id",
});
Bookmark.belongsTo(SpecificPet, {
  foreignKey: "specific_pet_id",  
});

Customer.hasMany(Bookmark, {
  foreignKey: "customer_id",
});
Bookmark.belongsTo(Customer, {
  foreignKey: "customer_id",
});

export { sequelize, GeneralPet, SpecificPet, Bookmark, Customer };