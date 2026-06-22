import dotenv from "dotenv";
dotenv.config();
import express, { Request, Response } from "express";
import userRoute from "./routes/userRoute"
import busRoute from "./routes/busRoute"
import tripRoute from "./routes/tripRoute"
import seatRoute from "./routes/seatRoute"
import reversationRoute from "./routes/reversationRoute"

const app=express();
const port =process.env.PORT || 8080;

app.use(express.json());


app.use("/api/user",userRoute);
app.use("/api/bus",busRoute);
app.use("/api/seat",seatRoute);
app.use("/api/trip",tripRoute);
app.use("/api/reservation",reversationRoute);

app.get("/", (req:Request, res:Response) => {
res.send("hello doli");
});
app.listen(port,()=>{
console.log(`server is listening on port ${port}`);
});