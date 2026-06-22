import { Request, Response } from "express";
export declare const createTrip: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const searchTrips: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const getAllTrips: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const getTripById: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const deleteTrip: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
//# sourceMappingURL=tripController.d.ts.map