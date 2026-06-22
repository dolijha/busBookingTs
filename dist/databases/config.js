"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const sequelize = new sequelize_1.Sequelize(process.env.DatabaseName || 'busDb', process.env.DatabaseUser || 'root', process.env.DatabasePassword || 'dolijha93', {
    host: process.env.DatabaseHost || 'localhost',
    dialect: 'mysql',
    logging: false,
});
try {
    sequelize.authenticate();
    console.log('connection has been established successfully.');
}
catch (error) {
    console.log("unable to connect database", error);
}
sequelize.sync();
console.log("table synced");
sequelize.drop();
console.log("All tables dropped");
exports.default = sequelize;
//# sourceMappingURL=config.js.map