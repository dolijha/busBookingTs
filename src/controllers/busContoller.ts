import { Request, Response } from "express";
import Bus from "../models/bus";
import Seat from "../models/seat"
export const createBus=async(req:Request,res:Response)=>{
    try{
    const { busName, busNumber, source, destination, totalSeats } = req.body;
    if (!busName ||!busNumber ||!source ||!destination ||!totalSeats ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }
    const busExist = await Bus.findOne({ where: { busNumber },});
   if (busExist) {
      return res.status(400).json({
        success: false,
        message: "Bus already exists with this bus number",
      });
    }
    const bus = await Bus.create({
      busName,
      busNumber,
      source,
      destination,
      totalSeats,
    });
    for (let i = 1; i <= totalSeats; i++) {
      await Seat.create({
        busId: Number(bus.get("id")),
        seatNumber: i,
      });
    }
    return res.status(201).json({
  success: true,
  message: "Bus created successfully",
  bus,
});
}catch(error){
       console.log(error);
        return res.status(500).json({
            success:false,
            message:"Internal server error"
        });
    }

}
export const getAllBuses=async(req:Request,res:Response)=>{
   try{
  const buses = await Bus.findAll();
       return res.status(200).json({
        success: true,
        message: `total buses are ${buses.length}`,
        buses,
      });
    }catch(error){
        console.log(error);
        return res.status(500).json({
            success:false,
            message:"Internal server error"
        });
    }

}
export const getBusById=async(req:Request,res:Response)=>{
     try{
        const id=Number(req.params.id);
        const bus = await Bus.findByPk(id);
  if (!bus) {
      return res.status(404).json({
        success: false,
        message: "Bus not found",
      });
    }
return res.status(200).json({
      success: true,
      bus,
    });

    }catch(error){
        console.log(error);
        return res.status(500).json({
            success:false,
            message:"Internal server error"
        });
    }

}
export const updateBus=async(req:Request,res:Response)=>{
     try{
    const id = Number(req.params.id);
    const bus = await Bus.findByPk(id);
     if (!bus) {
      return res.status(404).json({
        success: false,
        message: "Bus not found",
      });
    }
    if (req.body.busNumber) {
      const existingBus = await Bus.findOne({
        where: {
          busNumber: req.body.busNumber,
        },
      });
    if (existingBus && existingBus.get("id") !== bus.get("id")) {
        return res.status(400).json({
          success: false,
          message: "Bus number already exists",
        });
      }
    }
    if (req.body.totalSeats) {
  return res.status(400).json({
    success: false,
    message: "Total seats cannot be updated",
  });
}
await bus.update(req.body);

return res.status(200).json({
  success: true,
  message: "Bus updated successfully",
  bus,
});
    }catch(error){
        console.log(error);
        return res.status(500).json({
            success:false,
            message:"Internal server error"
        });
    }


}
export const deleteBus=async(req:Request,res:Response)=>{
     try{
        const id=Number(req.params.id);
    const bus = await Bus.findByPk(id);
 if (!bus) {
      return res.status(404).json({
        success: false,
        message: "Bus not found",
      });
    }
await bus.destroy();
return res.status(200).json({
      success: true,
      message: "Bus deleted successfully",
    });

    }catch(error){
        console.log(error);
        return res.status(500).json({
            success:false,
            message:"Internal server error"
        });
    }


}