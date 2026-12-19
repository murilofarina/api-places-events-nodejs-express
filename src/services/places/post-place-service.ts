import { PlaceModel } from "../../models/place-model";
import * as PlaceRepository from "../../repositories/places-repository";
import * as HttpResponse from "../../utils/http-helper";

export const postPlaceService = async (place: PlaceModel) => {

    let response = null;
    
    if(!place || typeof place !== "object" || Object.keys(place).length !== 0) {

        await PlaceRepository.insertPlayer(place);
        response = await HttpResponse.created();

    } else {

        response = await HttpResponse.badRequest();

    }
    return response; 
}