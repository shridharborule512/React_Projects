// src/data/equipmentData.js
export const equipmentCategories = {
  TRACTORS: 'Tractors',
  HARVESTING: 'Harvesting Equipment',
  TILLAGE: 'Tillage Equipment',
  PLANTING: 'Planting & Seeding',
  IRRIGATION: 'Irrigation Systems',
  SPRAYING: 'Spraying Equipment',
  HAY_FORAGE: 'Hay & Forage',
  MATERIAL_HANDLING: 'Material Handling'
};

export const mockEquipment = [
  {
    id: 1,
    name: 'John Deere 6120M Tractor',
    category: 'Tractors',
    model: '6120M',
    brand: 'John Deere',
    year: 2023,
    horsepower: 120,
    engineHours: 250,
    fuelType: 'Diesel',
    transmission: 'AutoQuad Plus',
    
    // Rental details
    rentalRate: {
      hourly: 85,
      daily: 650,
      weekly: 3800,
      monthly: 12000
    },
    minimumRentalHours: 4,
    deposit: 2500,
    
    // Availability
    status: 'available', // available, rented, maintenance, reserved
    location: 'North Field Warehouse',
    availableFrom: '2024-01-15',
    availableUntil: '2024-12-20',
    
    // Seasonal info
    peakSeason: ['Spring', 'Fall'],
    bestFor: ['Plowing', 'Tilling', 'Hauling'],
    
    // Maintenance
    lastMaintenance: '2024-01-10',
    nextMaintenanceDue: '2024-04-10',
    maintenanceIntervalHours: 500,
    serviceHistory: [],
    
    // Images
    images: ['tractor1.jpg', 'tractor1_side.jpg'],
    
    // Specifications
    specifications: {
      weight: '6500 kg',
      fuelCapacity: '120 L',
      hydraulicFlow: '85 L/min',
      ptoPower: '100 HP'
    },
    
    attachments: ['Front Loader', 'Backhoe', 'Pallet Forks'],
    
    rating: 4.8,
    totalRentals: 45,
    farmerReviews: []
  },
  {
    id: 2,
    name: 'Combine Harvester CX880',
    category: 'Harvesting Equipment',
    brand: 'New Holland',
    model: 'CX880',
    year: 2022,
    horsepower: 380,
    
    rentalRate: {
      hourly: 150,
      daily: 1200,
      weekly: 7000,
      monthly: 24000
    },
    deposit: 5000,
    
    status: 'available',
    location: 'South Field Station',
    
    peakSeason: ['Summer', 'Fall'],
    bestFor: ['Wheat Harvest', 'Corn Harvest', 'Soybean'],
    
    specifications: {
      grainTankCapacity: '12,000 L',
      cuttingWidth: '9.1 m',
      unloadingRate: '120 L/s'
    }
  },
  {
    id: 3,
    name: 'Center Pivot Irrigation System',
    category: 'Irrigation Systems',
    brand: 'Valley',
    coverage: '120 acres',
    rentalRate: {
      daily: 450,
      weekly: 2500,
      monthly: 8500
    },
    status: 'maintenance',
    location: 'East Field'
  }
];