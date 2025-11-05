export interface BinLocation {
  bin_id: string;
  location: { lat: number; lng: number };
  type: string;
  capacity: string;
  ward: string;
  status: "active" | "inactive" | "maintenance";
  fill_level: number;
  last_updated: string;
  battery_level: number;
  signal_strength: "good" | "fair" | "poor";
  last_collection: string;
}

export interface Route {
  route_id: string;
  driver_id: string;
  bins_to_collect: string[];
  estimated_duration: string;
  total_distance: string;
  priority_level: "high" | "medium" | "low";
}

export interface Alert {
  id: string;
  type: "overflow" | "maintenance" | "battery" | "dumpsite";
  bin_id?: string;
  message: string;
  priority: "high" | "medium" | "low";
  timestamp: string;
}

export interface RecyclingOpportunity {
  opportunity_id: string;
  location: { lat: number; lng: number };
  material_type: string;
  estimated_quantity_kg: number;
  recycler_contact: string;
  collection_deadline: string;
}

export interface PerformanceMetrics {
  date: string;
  bins_served: number;
  total_waste_collected_kg: number;
  fuel_efficiency: string;
  collection_efficiency: string;
  cost_savings_kes: number;
}

export const mockBins: BinLocation[] = [
  {
    bin_id: "BIN_MK_001",
    location: { lat: -0.0671, lng: 34.7221 },
    type: "communal_bin",
    capacity: "240L",
    ward: "Majengo",
    status: "active",
    fill_level: 92,
    last_updated: "2024-01-15T08:30:00Z",
    battery_level: 78,
    signal_strength: "good",
    last_collection: "2024-01-14T09:00:00Z",
  },
  {
    bin_id: "BIN_MK_002",
    location: { lat: -0.0685, lng: 34.7238 },
    type: "communal_bin",
    capacity: "240L",
    ward: "Mbale",
    status: "active",
    fill_level: 45,
    last_updated: "2024-01-15T08:25:00Z",
    battery_level: 85,
    signal_strength: "good",
    last_collection: "2024-01-15T08:30:00Z",
  },
  {
    bin_id: "BIN_MK_003",
    location: { lat: -0.0701, lng: 34.7215 },
    type: "communal_bin",
    capacity: "240L",
    ward: "Majengo",
    status: "active",
    fill_level: 78,
    last_updated: "2024-01-15T08:20:00Z",
    battery_level: 92,
    signal_strength: "good",
    last_collection: "2024-01-14T14:00:00Z",
  },
  {
    bin_id: "BIN_MB_004",
    location: { lat: -0.0658, lng: 34.7245 },
    type: "communal_bin",
    capacity: "240L",
    ward: "Mbale",
    status: "active",
    fill_level: 23,
    last_updated: "2024-01-15T08:15:00Z",
    battery_level: 88,
    signal_strength: "good",
    last_collection: "2024-01-15T07:45:00Z",
  },
  {
    bin_id: "BIN_LG_005",
    location: { lat: -0.0715, lng: 34.7195 },
    type: "communal_bin",
    capacity: "240L",
    ward: "Luanda",
    status: "active",
    fill_level: 67,
    last_updated: "2024-01-15T08:10:00Z",
    battery_level: 75,
    signal_strength: "fair",
    last_collection: "2024-01-14T16:30:00Z",
  },
  {
    bin_id: "BIN_LG_006",
    location: { lat: -0.0692, lng: 34.7268 },
    type: "communal_bin",
    capacity: "240L",
    ward: "Luanda",
    status: "active",
    fill_level: 88,
    last_updated: "2024-01-15T08:05:00Z",
    battery_level: 82,
    signal_strength: "good",
    last_collection: "2024-01-14T11:20:00Z",
  },
];

export const mockRoutes: Route[] = [
  {
    route_id: "ROUTE_MK_001",
    driver_id: "DRV_001",
    bins_to_collect: ["BIN_MK_001", "BIN_MK_003", "BIN_LG_006"],
    estimated_duration: "1.5 hours",
    total_distance: "12.3 km",
    priority_level: "high",
  },
  {
    route_id: "ROUTE_MB_002",
    driver_id: "DRV_002",
    bins_to_collect: ["BIN_MK_002", "BIN_MB_004"],
    estimated_duration: "0.8 hours",
    total_distance: "6.5 km",
    priority_level: "medium",
  },
];

export const mockAlerts: Alert[] = [
  {
    id: "ALERT_001",
    type: "overflow",
    bin_id: "BIN_MK_001",
    message: "Bin at 92% capacity - requires urgent collection",
    priority: "high",
    timestamp: "2024-01-15T08:30:00Z",
  },
  {
    id: "ALERT_002",
    type: "overflow",
    bin_id: "BIN_LG_006",
    message: "Bin at 88% capacity - schedule collection soon",
    priority: "medium",
    timestamp: "2024-01-15T08:05:00Z",
  },
  {
    id: "ALERT_003",
    type: "battery",
    bin_id: "BIN_LG_005",
    message: "Battery level at 75% - monitor sensor",
    priority: "low",
    timestamp: "2024-01-15T08:10:00Z",
  },
];

export const mockRecyclingOpportunities: RecyclingOpportunity[] = [
  {
    opportunity_id: "REC_001",
    location: { lat: -0.069, lng: 34.72 },
    material_type: "Plastic Bottles",
    estimated_quantity_kg: 120,
    recycler_contact: "EcoCycle Ltd - 0712345678",
    collection_deadline: "2024-01-18",
  },
  {
    opportunity_id: "REC_002",
    location: { lat: -0.068, lng: 34.724 },
    material_type: "Cardboard",
    estimated_quantity_kg: 85,
    recycler_contact: "GreenWaste Co - 0723456789",
    collection_deadline: "2024-01-20",
  },
];

export const mockPerformanceMetrics: PerformanceMetrics = {
  date: "2024-01-15",
  bins_served: 45,
  total_waste_collected_kg: 1250,
  fuel_efficiency: "8.2 km/L",
  collection_efficiency: "92%",
  cost_savings_kes: 8500,
};
