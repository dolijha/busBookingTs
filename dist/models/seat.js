"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const config_1 = __importDefault(require("../databases/config"));
const bus_1 = __importDefault(require("./bus"));
const Seat = config_1.default.define("Seat", {
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    seatNumber: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    busId: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
});
bus_1.default.hasMany(Seat, {
    foreignKey: "busId",
    onDelete: "CASCADE",
});
Seat.belongsTo(bus_1.default, {
    foreignKey: "busId",
});
exports.default = Seat;
//# sourceMappingURL=seat.js.map