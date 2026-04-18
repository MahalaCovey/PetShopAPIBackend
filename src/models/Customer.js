import { DataTypes } from "sequelize";
import sequelize from "../db/sequelize.js";   

const Customer = sequelize.define(
    "Customer",
    {
        customer_id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false,
        },
        first_name: {
            type: DataTypes.STRING(255),
            allowNull: false,
        },
        last_name: {
            type: DataTypes.STRING(255),
            allowNull: false,
        },
        email: {
            type: DataTypes.STRING(255),
            unique: true,
            allowNull: false,
        },
        member_since: {
            type: DataTypes.DATEONLY,
            defaultValue: DataTypes.NOW,
            allowNull: false,
        },
        in_use: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: true,
        },
        customer_password:{
            type: DataTypes.STRING(255),
            allowNull: false
        },
        customer_role:{
            type: DataTypes.ENUM("admin", "user"),
            allowNull: false,
            default: "user"
        },
        passwordResetTokenHash:{
            type: DataTypes.STRING(255),
            allowNull: true,
        },
        passwordResetExpiresAt:{
            type: DataTypes.DATE,
            allowNull: true
        }
    },
    {
        tableName: "customer",
        timestamps: false,
    }
);

export default Customer;