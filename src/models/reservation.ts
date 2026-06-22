import { DataTypes } from "sequelize";
import sequelize from "../databases/config";

import User from "./user";
import Trip from "./trip";
import Seat from "./seat";

const Reservation = sequelize.define("Reservation",
  {
    status:{
      type: DataTypes.ENUM("RESERVED", "CANCELLED"),
      defaultValue: "RESERVED",
      allowNull: false,
    },
userId:{
      type: DataTypes.INTEGER,
      allowNull: false,
    },
tripId:{
      type: DataTypes.INTEGER,
      allowNull: false,
    },
seatId:{
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  });
User.hasMany(Reservation, {
  foreignKey: "userId",
});
Reservation.belongsTo(User, {
  foreignKey: "userId",
});
Trip.hasMany(Reservation, {
  foreignKey: "tripId",
});
Reservation.belongsTo(Trip, {
  foreignKey: "tripId",
});
Seat.hasMany(Reservation, {
  foreignKey: "seatId",
});
Reservation.belongsTo(Seat, {
  foreignKey: "seatId",
});

export default Reservation;