import { DataTypes } from "sequelize";
import sequelize from "../db/sequelize.js";        

const GeneralPet = sequelize.define(
    "GeneralPet",
    {
        general_pet_id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false,
        },
        species: { 
            type: DataTypes.STRING(255),
            allowNull:false,
            unique: true,
        },
        price: {
            type: DataTypes.DOUBLE,
            allowNull: false,
        },
        in_use: {
            type: DataTypes.BOOLEAN,
            allowNull: true,
            defaultValue: true,
        },
    },
    {
        tableName:"general_pet",
        timestamps: false,
    }
);

export default GeneralPet;