import { noContent, ok } from "../../utils/http-helper";

export const getPlaceService = async () => {

    const data = { place: "quinta-aula" };
    let response = null;

    if(data) {
        response = await ok(data);
    } else {
        response = await noContent();
    }
    
    return response;
};