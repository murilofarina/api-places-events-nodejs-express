import { Request, Response } from "express";
import * as serviceGet from "../services/events/get-event-service"
import * as servicePost from "../services/events/post-event-service"

export const getEvent = async (req: Request, res: Response) => {

    const httpResponse = await serviceGet.getEventService();
    
    res.status(httpResponse.statusCode).json(httpResponse.body);

}

export const postEvent = async (req: Request, res: Response) => {

    const bodyValue = req.body;
    const httpResponse = await servicePost.postEventService(bodyValue);

    res.status(httpResponse.statusCode).json(httpResponse.body);

}