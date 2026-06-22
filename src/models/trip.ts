import { DataTypes } from "sequelize";
import sequelize from "../databases/config";
import Bus from "./bus";

const Trip = sequelize.define("Trip", {
  id:{
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
journeyDate:{
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
departureTime:{
    type: DataTypes.TIME,
    allowNull: false,
  },
busId:{
    type: DataTypes.INTEGER,
    allowNull: false,
  },
},
);


Bus.hasMany(Trip, {
     foreignKey: "busId"
     });
Trip.belongsTo(Bus, { foreignKey: "busId" });

export default Trip;