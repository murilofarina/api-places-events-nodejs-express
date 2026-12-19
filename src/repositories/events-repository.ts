import { EventModel } from "../models/event-model";

const database: EventModel[] = [
    {
        id: 1,
        placeId: 1,
        name: "Noite Italiana",
        category: "Gastronomy",
        date: "2027-01-09",
        time: "18:00",
        price: 50,
        capacity: 50
    }
]

export const findAllEvents = async (): Promise<EventModel[]> => {
    return database;
}