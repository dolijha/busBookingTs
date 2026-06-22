import { Request, Response } from "express";
export declare const createBus: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const getAllBuses: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const getBusById: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const updateBus: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const deleteBus: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
//# sourceMappingURL=busContoller.d.ts.map