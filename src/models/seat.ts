import { DataTypes } from "sequelize";
import sequelize from "../databases/config";
import Bus from "./bus";
const Seat =sequelize.define("Seat",{
    id:{
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
    seatNumber: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    busId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
})
Bus.hasMany(Seat, {
  foreignKey: "busId",
  onDelete: "CASCADE",
});
Seat.belongsTo(Bus, {
  foreignKey: "busId",
});
export default Seat;