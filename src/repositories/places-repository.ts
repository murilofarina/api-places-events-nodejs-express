interface PlaceModel {
    id: number;
    name: string;
}

const database: PlaceModel[] = [
    { id: 1, name: "quinta-aula" },
    { id: 2, name: "vó-laura" },
];

export const findAllPlaces = async (): Promise<PlaceModel[]> => {
    return database;
};

export const findPlaceById = async (
    id: number
): Promise<PlaceModel | undefined> => {
    return database.find( place => place.id );
};