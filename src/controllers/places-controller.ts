import { Request, Response } from "express";
import * as serviceGet from "../services/places/get-place-service";
import * as servicePost from "../services/places/post-place-service";
import * as serviceDelete from "../services/places/delete-place-service";
import * as serviceUpdate from "../services/places/update-place-service";
import * as httpHelper from "../utils/http-helper";
import { StatisticsModel } from "../models/statistics.model";

export const getPlace = async (req: Request, res: Response) => {
    
    const httpResponse = await serviceGet.getPlaceService();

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

    const httpResponse = await serviceGet.getPlaceByIdService(id);

    res.status(httpResponse.statusCode).json(httpResponse.body);
}

export const postPlace = async (req: Request, res: Response) => {

    const bodyValue = req.body;

    const httpResponse = await servicePost.postPlaceService(bodyValue);

    if(httpResponse) {
        res.status(httpResponse.statusCode).json(httpResponse.body);
    }
    
};

export const deletePlace = async (req: Request, res: Response) => {

    const idParam = req.params.id;
    if(typeof idParam !== "string") {
        const httpResponse = await httpHelper.badRequest();

        res.status(httpResponse.statusCode).json(httpResponse.body);

        return;
    }
    const id = parseInt(idParam, 10);

    const httpResponse = await serviceDelete.deletePlaceService(id);

    res.status(httpResponse.statusCode).json(httpResponse.body);

}

export const updatePlace = async (req: Request, res: Response) => {

    const idParam = req.params.id;
    if(typeof idParam !== "string") {
        const httpResponse = await httpHelper.badRequest();

        res.status(httpResponse.statusCode).json(httpResponse.body);

        return;
    }
    const id = parseInt(idParam, 10);
    const bodyValue: StatisticsModel = req.body;

    const httpResponse = await serviceUpdate.updatePlayerService(id, bodyValue);

    res.status(httpResponse.statusCode).json(httpResponse.body);

}