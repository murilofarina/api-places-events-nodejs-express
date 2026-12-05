import { Request, Response } from "express";
import * as service from "../services/places/get-place-service";
import * as httpHelper from "../utils/http-helper";

export const getPlace = async (req: Request, res: Response) => {
    
    const httpResponse = await service.getPlaceService();

    res.status(httpResponse.statusCode).json(httpResponse.body);

};

export const getPlaceById = async (req: Request, res: Response) => {

    const idParam = req.params.id;

    if(typeof idParam !== "string") {
        const httpResponse = await httpHelper.badRequest();

        res.status(httpResponse.statusCode).json(httpResponse.body);

        return;
    }

    const id = parseInt(idParam, 10);

    const httpResponse = await service.getPlaceByIdService(id);

    res.status(httpResponse.statusCode).json(httpResponse.body);
}