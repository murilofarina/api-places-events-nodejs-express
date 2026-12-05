import { Request, Response } from "express";
import { getPlaceService } from "../services/places/get-place-service";

export const getPlace = async (req: Request, res: Response) => {
    
    const data = await getPlaceService();
    res.status(200).json(data);
    
}