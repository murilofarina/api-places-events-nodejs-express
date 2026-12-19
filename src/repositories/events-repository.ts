import { EventModel } from "../models/event-model";
import { readJsonFile } from "../utils/read-json";
import fs from "fs/promises";

const EVENTS_PATH = "./src/data/events.json";
const eventsPromise = readJsonFile<EventModel[]>(EVENTS_PATH);

export const findAllEvents = async (): Promise<EventModel[]> => {
    return eventsPromise;
};

export const insertEvent = async (event: EventModel) => {

    const events = await eventsPromise;
    events.push(event);

};