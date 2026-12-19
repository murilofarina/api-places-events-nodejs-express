import { EventModel } from "../../models/event-model";
import * as EventRepository from "../../repositories/events-repository"
import * as HttpResponse from "../../utils/http-helper"

export const postEventService = async (event: EventModel) => {

    let response = null;

    if(!event || typeof(event) !== "object" || Object.keys(event).length !== 0) {

        await EventRepository.insertEvent(event);
        response = await HttpResponse.created();

    } else {

        response = await HttpResponse.badRequest();

    }
    return response;
}