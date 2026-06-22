import { Request, Response } from "express";
interface AuthRequest extends Request {
    user?: {
        id: number;
    };
}
export declare const bookSeats: (req: AuthRequest, res: Response) => Promise<Response>;
export declare const getMyBookings: (req: AuthRequest, res: Response) => Promise<Response>;
export declare const cancelBooking: (req: AuthRequest, res: Response) => Promise<Response>;
export {};
//# sourceMappingURL=reversationContoller.d.ts.map