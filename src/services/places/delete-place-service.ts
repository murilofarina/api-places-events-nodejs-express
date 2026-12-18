import { PlaceModel } from "../../models/place-model";
import * as PlaceRepository from "../../repositories/places-repository";
import * as HttpResponse from "../../utils/http-helper";

export const deletePlaceService = async (id: number) => {

    let response = null;
    await PlaceRepository.deleteOnePlayer(id);
    response = HttpResponse.ok({message: "deleted"});

    return response;
}