import * as EventRepository from "../../repositories/events-repository";
import * as HttpResponse from "../../utils/http-helper";

export const getEventService = async () => {

    const data = await EventRepository.findAllEvents();
    let response = null;

    if(data) {
        response = await HttpResponse.ok(data);
    } else {
        response = await HttpResponse.noContent();
    }

    return response;
}