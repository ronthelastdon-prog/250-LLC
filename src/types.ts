export interface CityHeadline {
  title: string;
  detail: string;
}

export interface CameraFeed {
  id: string;
  name: string;
  category: "Finance" | "Transport" | "Tourism" | "Waterfront" | "Skyline";
  description: string;
  coord: string;
  overlayData: string[];
  youtubeId: string;
  videoUrl?: string;
}

export interface CityData {
  id: string;
  name: string;
  subName: string;
  population: string;
  metroPopulation: string;
  gdp: string;
  weather: string;
  governor: string;
  mayor: string;
  activities: string[]; // exactly 3
  headlines: CityHeadline[]; // exactly 3
  whyExists: string;
  cameras: CameraFeed[];
}
