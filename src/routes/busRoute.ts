import {Router} from "express";
import {createBus,getAllBuses,getBusById,updateBus,deleteBus} from "../controllers/busContoller";
import {auth,isAdmin} from "../middlewares/authmiddleware"

const router = Router();
router.post("/createbus",auth,isAdmin,createBus);
router.get("/buses",getAllBuses);
router.get("/:id",getBusById);
router.patch("/updatebus/:id",auth ,isAdmin,updateBus);
router.delete("/deletebus/:id",auth,isAdmin,deleteBus);


export default router;