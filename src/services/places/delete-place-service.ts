import { PlaceModel } from "../../models/place-model";
import * as PlaceRepository from "../../repositories/places-repository";
import * as HttpResponse from "../../utils/http-helper";

export const deletePlaceService = async (id: number) => {

    let response = null;
    const isDeleted = await PlaceRepository.deleteOnePlayer(id);
   
    if(isDeleted) {
        response = await HttpResponse.ok({message: "deleted"});
    } else {
        response = await HttpResponse.badRequest();
    }

    return response;
}