export interface Trip {
  id: number;
  destination: string;
  days: number;
  budget: number;
  travel_type: string;
  start_date: string;
  end_date: string;
  owner_id: number;
  itinerary: {
    destination: string;
    days: number;
    budget: number;
    weather: string;
    hotels: string;
    places: string;
    itinerary: string;
  };
}