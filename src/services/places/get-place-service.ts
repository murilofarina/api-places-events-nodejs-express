import * as PlaceRepository from "../../repositories/places-repository";
import { noContent, ok } from "../../utils/http-helper";

export const getPlaceService = async () => {

    const data = await PlaceRepository.findAllPlaces();
    let response = null;

    if(data) {
        response = await ok(data);
    } else {
        response = await noContent();
    }
    
    return response;
};