import { DataTypes } from "sequelize";
import sequelize from "../db/sequelize.js";

const Bookmark = sequelize.define(
    "Bookmark",
    {
        bookmark_id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false,
        },
        bookmarked_since: {
            type: DataTypes.DATEONLY,
            defaultValue: DataTypes.NOW,
            allowNull: false,
        },
        in_use: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: true,
        },
        specific_pet_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "specific_pet", 
                key: "specific_pet_id",
            },
         },
         customer_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "customer", 
                key: "customer_id",
            },
         }, 
    },
    {
        tableName: "bookmark",
        timestamps: false,
    }
);

export default Bookmark;