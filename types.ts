export enum SectionId {
  Home = 'home',
  About = 'about',
  Predictions = 'predictions',
  Routing = 'routing',
  Dashboard = 'dashboard',
  Comparison = 'comparison',
  Contact = 'contact',
}

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface RoutePlan {
  routeSummary: string;
  totalDistance: string;
  estimatedDuration: string;
  originCoordinates: Coordinates;
  destinationCoordinates: Coordinates;
  stops: {
    location: string;
    coordinates: Coordinates;
    chargerType: string;
    predictedWaitTime: string;
    costEstimate: string;
    chargeDuration: string;
  }[];
  carbonSaved: string;
}

export interface DashboardMetric {
  name: string;
  value: number;
  unit: string;
  trend: 'up' | 'down' | 'neutral';
}