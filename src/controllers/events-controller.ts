import { Request, Response } from "express";
import * as serviceGet from "../services/events/get-event-service"

export const getEvent = async (req: Request, res: Response) => {

    const httpResponse = await serviceGet.getEventService();
    
    res.status(httpResponse.statusCode).json(httpResponse.body);

}