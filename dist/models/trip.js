"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const config_1 = __importDefault(require("../databases/config"));
const bus_1 = __importDefault(require("./bus"));
const Trip = config_1.default.define("Trip", {
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    journeyDate: {
        type: sequelize_1.DataTypes.DATEONLY,
        allowNull: false,
    },
    departureTime: {
        type: sequelize_1.DataTypes.TIME,
        allowNull: false,
    },
    busId: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
});
bus_1.default.hasMany(Trip, {
    foreignKey: "busId"
});
Trip.belongsTo(bus_1.default, { foreignKey: "busId" });
exports.default = Trip;
//# sourceMappingURL=trip.js.map