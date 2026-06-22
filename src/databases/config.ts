import { Sequelize} from "sequelize";
import dotenv from "dotenv";
dotenv.config();

const sequelize = new Sequelize(
     process.env.DatabaseName || 'busDb',
     process.env.DatabaseUser || 'root',
     process.env.DatabasePassword || 'dolijha93', {
     host: process.env.DatabaseHost || 'localhost',
     dialect:'mysql',
     logging: false, 
});
try{
    sequelize.authenticate();
    console.log('connection has been established successfully.');
} catch(error){
    console.log("unable to connect database",error);
}
sequelize.sync();
console.log("table synced");

export default sequelize
