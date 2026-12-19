import { PlaceModel } from "../models/place-model";
import { StatisticsModel } from "../models/statistics.model";

const database: PlaceModel[] = [
    {
      "id": 1,
      "name": "Brasa & Companhia",
      "category": "Restaurant",
      "city": "Presidente Prudente",
      "priceRange": 3,
      "features": {
        "poolTable": false,
        "liveMusic": false,
        "outdoorArea": false,
        "parking": false,
        "danceFloor": false
      },
      "statistics": {
        "rating": 3.7,
        "reviews": 293,
        "popularity": 66
      }
    },
    {
      "id": 2,
      "name": "Cantina do Bosque",
      "category": "Restaurant",
      "city": "Presidente Prudente",
      "priceRange": 1,
      "features": {
        "poolTable": false,
        "liveMusic": false,
        "outdoorArea": true,
        "parking": true,
        "danceFloor": false
      },
      "statistics": {
        "rating": 3.7,
        "reviews": 116,
        "popularity": 46
      }
    },
    {
      "id": 3,
      "name": "Sabor da Vila",
      "category": "Restaurant",
      "city": "Presidente Prudente",
      "priceRange": 3,
      "features": {
        "poolTable": false,
        "liveMusic": false,
        "outdoorArea": false,
        "parking": true,
        "danceFloor": false
      },
      "statistics": {
        "rating": 4.1,
        "reviews": 42,
        "popularity": 46
      }
    },
    {
      "id": 4,
      "name": "Bistrô Aurora",
      "category": "Restaurant",
      "city": "Presidente Prudente",
      "priceRange": 1,
      "features": {
        "poolTable": false,
        "liveMusic": false,
        "outdoorArea": true,
        "parking": false,
        "danceFloor": false
      },
      "statistics": {
        "rating": 3.8,
        "reviews": 628,
        "popularity": 38
      }
    },
    {
      "id": 5,
      "name": "Pimenta Urbana",
      "category": "Restaurant",
      "city": "Presidente Prudente",
      "priceRange": 3,
      "features": {
        "poolTable": false,
        "liveMusic": false,
        "outdoorArea": false,
        "parking": true,
        "danceFloor": false
      },
      "statistics": {
        "rating": 3.8,
        "reviews": 570,
        "popularity": 88
      }
    },
    {
      "id": 6,
      "name": "Garage Pub",
      "category": "Bar",
      "city": "Presidente Prudente",
      "priceRange": 1,
      "features": {
        "poolTable": true,
        "liveMusic": true,
        "outdoorArea": false,
        "parking": false,
        "danceFloor": false
      },
      "statistics": {
        "rating": 4.2,
        "reviews": 296,
        "popularity": 35
      }
    },
    {
      "id": 7,
      "name": "Esquina 27",
      "category": "Bar",
      "city": "Presidente Prudente",
      "priceRange": 1,
      "features": {
        "poolTable": false,
        "liveMusic": false,
        "outdoorArea": true,
        "parking": true,
        "danceFloor": false
      },
      "statistics": {
        "rating": 4.5,
        "reviews": 360,
        "popularity": 70
      }
    },
    {
      "id": 8,
      "name": "Boteco do Ipê",
      "category": "Bar",
      "city": "Presidente Prudente",
      "priceRange": 1,
      "features": {
        "poolTable": true,
        "liveMusic": true,
        "outdoorArea": false,
        "parking": true,
        "danceFloor": false
      },
      "statistics": {
        "rating": 3.8,
        "reviews": 356,
        "popularity": 48
      }
    },
    {
      "id": 9,
      "name": "Barril 18",
      "category": "Bar",
      "city": "Presidente Prudente",
      "priceRange": 1,
      "features": {
        "poolTable": false,
        "liveMusic": true,
        "outdoorArea": true,
        "parking": false,
        "danceFloor": false
      },
      "statistics": {
        "rating": 4.1,
        "reviews": 379,
        "popularity": 79
      }
    },
    {
      "id": 10,
      "name": "Quintal 45",
      "category": "Bar",
      "city": "Presidente Prudente",
      "priceRange": 3,
      "features": {
        "poolTable": true,
        "liveMusic": false,
        "outdoorArea": false,
        "parking": true,
        "danceFloor": false
      },
      "statistics": {
        "rating": 3.9,
        "reviews": 56,
        "popularity": 93
      }
    },
    {
      "id": 11,
      "name": "Rock Station",
      "category": "Pub",
      "city": "Presidente Prudente",
      "priceRange": 3,
      "features": {
        "poolTable": true,
        "liveMusic": true,
        "outdoorArea": false,
        "parking": false,
        "danceFloor": false
      },
      "statistics": {
        "rating": 3.7,
        "reviews": 399,
        "popularity": 45
      }
    },
    {
      "id": 12,
      "name": "Black Vinyl",
      "category": "Pub",
      "city": "Presidente Prudente",
      "priceRange": 3,
      "features": {
        "poolTable": false,
        "liveMusic": false,
        "outdoorArea": true,
        "parking": true,
        "danceFloor": false
      },
      "statistics": {
        "rating": 3.9,
        "reviews": 645,
        "popularity": 81
      }
    },
    {
      "id": 13,
      "name": "Old Barrel",
      "category": "Pub",
      "city": "Presidente Prudente",
      "priceRange": 3,
      "features": {
        "poolTable": true,
        "liveMusic": true,
        "outdoorArea": false,
        "parking": true,
        "danceFloor": false
      },
      "statistics": {
        "rating": 3.8,
        "reviews": 83,
        "popularity": 40
      }
    },
    {
      "id": 14,
      "name": "The Copper Room",
      "category": "Pub",
      "city": "Presidente Prudente",
      "priceRange": 3,
      "features": {
        "poolTable": false,
        "liveMusic": true,
        "outdoorArea": true,
        "parking": false,
        "danceFloor": false
      },
      "statistics": {
        "rating": 3.8,
        "reviews": 308,
        "popularity": 45
      }
    },
    {
      "id": 15,
      "name": "Amplifica Pub",
      "category": "Pub",
      "city": "Presidente Prudente",
      "priceRange": 1,
      "features": {
        "poolTable": true,
        "liveMusic": false,
        "outdoorArea": false,
        "parking": true,
        "danceFloor": true
      },
      "statistics": {
        "rating": 4.8,
        "reviews": 401,
        "popularity": 70
      }
    },
    {
      "id": 16,
      "name": "Neon Club",
      "category": "Nightclub",
      "city": "Presidente Prudente",
      "priceRange": 2,
      "features": {
        "poolTable": false,
        "liveMusic": true,
        "outdoorArea": false,
        "parking": false,
        "danceFloor": true
      },
      "statistics": {
        "rating": 4.5,
        "reviews": 385,
        "popularity": 55
      }
    },
    {
      "id": 17,
      "name": "Órbita Night",
      "category": "Nightclub",
      "city": "Presidente Prudente",
      "priceRange": 2,
      "features": {
        "poolTable": false,
        "liveMusic": false,
        "outdoorArea": false,
        "parking": true,
        "danceFloor": true
      },
      "statistics": {
        "rating": 4.0,
        "reviews": 285,
        "popularity": 44
      }
    },
    {
      "id": 18,
      "name": "Distrito 21",
      "category": "Nightclub",
      "city": "Presidente Prudente",
      "priceRange": 3,
      "features": {
        "poolTable": false,
        "liveMusic": true,
        "outdoorArea": false,
        "parking": true,
        "danceFloor": true
      },
      "statistics": {
        "rating": 4.5,
        "reviews": 558,
        "popularity": 66
      }
    },
    {
      "id": 19,
      "name": "Pulse House",
      "category": "Nightclub",
      "city": "Presidente Prudente",
      "priceRange": 1,
      "features": {
        "poolTable": false,
        "liveMusic": true,
        "outdoorArea": false,
        "parking": false,
        "danceFloor": true
      },
      "statistics": {
        "rating": 4.2,
        "reviews": 288,
        "popularity": 63
      }
    },
    {
      "id": 20,
      "name": "Lunar Club",
      "category": "Nightclub",
      "city": "Presidente Prudente",
      "priceRange": 3,
      "features": {
        "poolTable": false,
        "liveMusic": false,
        "outdoorArea": false,
        "parking": true,
        "danceFloor": true
      },
      "statistics": {
        "rating": 4.0,
        "reviews": 69,
        "popularity": 64
      }
    },
    {
      "id": 21,
      "name": "Grão & Prosa",
      "category": "Cafe",
      "city": "Presidente Prudente",
      "priceRange": 1,
      "features": {
        "poolTable": false,
        "liveMusic": false,
        "outdoorArea": false,
        "parking": false,
        "danceFloor": false
      },
      "statistics": {
        "rating": 4.7,
        "reviews": 422,
        "popularity": 69
      }
    },
    {
      "id": 22,
      "name": "Café Horizonte",
      "category": "Cafe",
      "city": "Presidente Prudente",
      "priceRange": 1,
      "features": {
        "poolTable": false,
        "liveMusic": false,
        "outdoorArea": true,
        "parking": true,
        "danceFloor": false
      },
      "statistics": {
        "rating": 3.8,
        "reviews": 592,
        "popularity": 75
      }
    },
    {
      "id": 23,
      "name": "Casa do Grão",
      "category": "Cafe",
      "city": "Presidente Prudente",
      "priceRange": 1,
      "features": {
        "poolTable": false,
        "liveMusic": false,
        "outdoorArea": false,
        "parking": true,
        "danceFloor": false
      },
      "statistics": {
        "rating": 4.5,
        "reviews": 417,
        "popularity": 93
      }
    },
    {
      "id": 24,
      "name": "Manhã Clara",
      "category": "Cafe",
      "city": "Presidente Prudente",
      "priceRange": 1,
      "features": {
        "poolTable": false,
        "liveMusic": false,
        "outdoorArea": true,
        "parking": false,
        "danceFloor": false
      },
      "statistics": {
        "rating": 3.9,
        "reviews": 264,
        "popularity": 68
      }
    },
    {
      "id": 25,
      "name": "Café 013",
      "category": "Cafe",
      "city": "Presidente Prudente",
      "priceRange": 3,
      "features": {
        "poolTable": false,
        "liveMusic": false,
        "outdoorArea": false,
        "parking": true,
        "danceFloor": false
      },
      "statistics": {
        "rating": 4.4,
        "reviews": 609,
        "popularity": 86
      }
    },
    {
      "id": 26,
      "name": "Arena da Sinuca",
      "category": "Entertainment",
      "city": "Presidente Prudente",
      "priceRange": 2,
      "features": {
        "poolTable": true,
        "liveMusic": false,
        "outdoorArea": false,
        "parking": false,
        "danceFloor": false
      },
      "statistics": {
        "rating": 3.8,
        "reviews": 153,
        "popularity": 98
      }
    },
    {
      "id": 27,
      "name": "Strike Bowling",
      "category": "Entertainment",
      "city": "Presidente Prudente",
      "priceRange": 1,
      "features": {
        "poolTable": false,
        "liveMusic": false,
        "outdoorArea": true,
        "parking": true,
        "danceFloor": false
      },
      "statistics": {
        "rating": 4.6,
        "reviews": 124,
        "popularity": 54
      }
    },
    {
      "id": 28,
      "name": "Pixel Arcade",
      "category": "Entertainment",
      "city": "Presidente Prudente",
      "priceRange": 3,
      "features": {
        "poolTable": false,
        "liveMusic": false,
        "outdoorArea": false,
        "parking": true,
        "danceFloor": false
      },
      "statistics": {
        "rating": 3.7,
        "reviews": 444,
        "popularity": 43
      }
    },
    {
      "id": 29,
      "name": "Escape Lab",
      "category": "Entertainment",
      "city": "Presidente Prudente",
      "priceRange": 2,
      "features": {
        "poolTable": false,
        "liveMusic": false,
        "outdoorArea": true,
        "parking": false,
        "danceFloor": false
      },
      "statistics": {
        "rating": 4.1,
        "reviews": 491,
        "popularity": 67
      }
    },
    {
      "id": 30,
      "name": "Palco Central",
      "category": "Entertainment",
      "city": "Presidente Prudente",
      "priceRange": 3,
      "features": {
        "poolTable": false,
        "liveMusic": true,
        "outdoorArea": false,
        "parking": true,
        "danceFloor": false
      },
      "statistics": {
        "rating": 4.8,
        "reviews": 23,
        "popularity": 49
      }
    }
];

export const findAllPlaces = async (): Promise<PlaceModel[]> => {
    return database;
};

export const findPlaceById = async (
    id: number
): Promise<PlaceModel | undefined> => {
    return database.find(place => place.id === id);
};

export const insertPlayer = async (place: PlaceModel) => {
  database.push(place);
};

export const deleteOnePlayer = async (id: number) => {

  const index = database.findIndex( place => place.id === id);

  if(index !== -1) {
    database.splice(index, 1);
    return true;
  }
  return false;
};

export const findAndModifyPlace = async (
  id: number, statistics: StatisticsModel
): Promise<PlaceModel> => {

  const placeIndex = database.findIndex( place => place.id === id )

  if(placeIndex !== -1) {
    database[placeIndex].statistics = statistics;
  }

  return database[placeIndex];
};