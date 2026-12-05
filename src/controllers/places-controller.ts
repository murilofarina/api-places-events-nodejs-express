import { Request, Response } from "express";
import { getPlaceService } from "../services/places/get-place-service";
import { ok } from "../utils/http-helper";

export const getPlace = async (req: Request, res: Response) => {
    
    const httpResponse = await getPlaceService();

    res.status(httpResponse.statusCode).json(httpResponse.body);

}