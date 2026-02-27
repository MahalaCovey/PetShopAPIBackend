import { DataTypes } from "sequelize";
import sequelize from "../db/sequelize.js";

const SpecificPet = sequelize.define(
  "SpecificPet",
  {
    specific_pet_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    description: {
      type: DataTypes.STRING(1000),
      allowNull: false,
    },
    sex: {
      type: DataTypes.STRING(1),
      allowNull: false,
    },
    in_use: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
        general_pet_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "general_pet", 
        key: "general_pet_id",
      },
    },
  },
  {
    tableName: "specific_pet",
    timestamps: false, 
  }
);

export default SpecificPet;