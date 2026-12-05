import { Request, Response } from "express";
import { getPlaceService } from "../services/places/get-place-service";
import { ok } from "../utils/http-helper";

export const getPlace = async (req: Request, res: Response) => {
    
    const data = await getPlaceService();
    
    const response = await ok(data);

    res.status(response.statusCode).json(response.body);

}