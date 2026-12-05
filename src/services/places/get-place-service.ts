import * as PlaceRepository from "../../repositories/places-repository";
import * as HttpResponse from "../../utils/http-helper";

export const getPlaceService = async () => {

    const data = await PlaceRepository.findAllPlaces();
    let response = null;

    if(data) {
        response = await HttpResponse.ok(data);
    } else {
        response = await HttpResponse.noContent();
    }
    
    return response;
};

export const getPlaceByIdService = async (id: number) => {

    const data = await PlaceRepository.findPlaceById(id);
    let response = null;

    if(data) {
        response = await HttpResponse.ok(data);
    } else {
        response = await HttpResponse.noContent()
    }

    return response;
}