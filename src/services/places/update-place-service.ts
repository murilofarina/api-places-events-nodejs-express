import { PlaceModel } from "../../models/place-model";
import { StatisticsModel } from "../../models/statistics.model";
import * as PlaceRepository from "../../repositories/places-repository";
import * as HttpResponse from "../../utils/http-helper";

export const updatePlayerService = async (id: number, statistics: StatisticsModel) => {

    const data = await PlaceRepository.findAndModifyPlace(id, statistics);

    let response = null;

    if(Object.keys(data).length === 0) {
        response = await HttpResponse.badRequest();
    } else {
        response = await HttpResponse.ok(data);
    }

    return response;
}