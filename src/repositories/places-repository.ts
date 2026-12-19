import { PlaceModel } from "../models/place-model";
import { StatisticsModel } from "../models/statistics.model";
import { readJsonFile } from "../utils/read-json";
import fs from "fs/promises";

const PLACES_PATH = "./src/data/places.json";
const placesPromise = readJsonFile<PlaceModel[]>(PLACES_PATH);

export const findAllPlaces = async (): Promise<PlaceModel[]> => {
    return placesPromise;
};

export const findPlaceById = async (
    id: number
): Promise<PlaceModel | undefined> => {

    const places = await placesPromise;
    return places.find(place => place.id === id);

};

export const insertPlayer = async (place: PlaceModel) => {

  const places = await placesPromise;
  places.push(place);
  
};

export const deleteOnePlayer = async (id: number): Promise<boolean> => {
  const places = await placesPromise;
  const index = places.findIndex( place => place.id === id);

  if(index === -1)
    return false;

  const updatedPlaces = places.filter(place => place.id !== id);

  await fs.writeFile (
    PLACES_PATH,
    JSON.stringify(updatedPlaces, null, 2),
    "utf-8"
  );

  places.splice(index, 1);
  return true;

};

export const findAndModifyPlace = async (
  id: number, statistics: StatisticsModel
): Promise<PlaceModel> => {

  const places = await placesPromise;
  const index = places.findIndex(place => place.id === id);

  if(index !== -1) {
    places[index].statistics = statistics;
  }

  return places[index];
};