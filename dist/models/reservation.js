"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const config_1 = __importDefault(require("../databases/config"));
const user_1 = __importDefault(require("./user"));
const trip_1 = __importDefault(require("./trip"));
const seat_1 = __importDefault(require("./seat"));
const Reservation = config_1.default.define("Reservation", {
    status: {
        type: sequelize_1.DataTypes.ENUM("RESERVED", "CANCELLED"),
        defaultValue: "RESERVED",
        allowNull: false,
    },
    userId: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    tripId: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    seatId: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
});
user_1.default.hasMany(Reservation, {
    foreignKey: "userId",
});
Reservation.belongsTo(user_1.default, {
    foreignKey: "userId",
});
trip_1.default.hasMany(Reservation, {
    foreignKey: "tripId",
});
Reservation.belongsTo(trip_1.default, {
    foreignKey: "tripId",
});
seat_1.default.hasMany(Reservation, {
    foreignKey: "seatId",
});
Reservation.belongsTo(seat_1.default, {
    foreignKey: "seatId",
});
exports.default = Reservation;
//# sourceMappingURL=reservation.js.map