export interface TripRequest {
    destination: string;
    days: number;
    startDate?: string;
    budget: 'budget' | 'moderate' | 'luxury';
    interests: string[];
}

export interface Activity {
    id: string;
    name: string;
    description: string;
    location: string;
    coordinates?: {
        lat: number;
        lng: number;
    };
    duration: string;
    cost?: string;
    type: 'sightseeing' | 'food' | 'activity' | 'relaxation' | 'other';
}

export interface DayPlan {
    day: number;
    theme: string;
    activities: Activity[];
}

export interface Itinerary {
    title: string;
    destination: string;
    duration: number;
    budget: string;
    days: DayPlan[];
    summary: string;
}

export interface WeatherData {
    date: string;
    maxTemp: number;
    minTemp: number;
    precipitationProbability: number;
    condition: string;
}
