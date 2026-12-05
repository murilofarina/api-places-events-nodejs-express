export interface PlaceModel {
    id: number;
    name: string;
    category: string;
    city: string;
    priceRange: number;
    features: {
        poolTable: boolean;
        liveMusic: boolean;
        outdoorArea: boolean;
        parking: boolean;
        danceFloor: boolean;
    },
    statistics: {
        rating: number;
        reviews: number;
        popularity: number;
    }
}