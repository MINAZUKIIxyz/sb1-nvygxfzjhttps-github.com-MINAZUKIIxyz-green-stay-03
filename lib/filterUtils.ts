export interface Rental {
  id: string;
  name: string;
  city: string;
  lat: number;
  lng: number;
  nightlyPrice: number;
  photos: string[];
  amenities: string[];
  energyFeatures: string[];
  accessibilityFeatures: string[];
  rating: number;
  description: string;
  maxGuests: number;
  bedrooms: number;
  bathrooms: number;
}

export interface FilterState {
  priceRange: [number, number];
  selectedCity: string;
  selectedAmenities: string[];
  selectedEnergyFeatures: string[];
  selectedAccessibilityFeatures: string[];
}

export const filterByPrice = (rental: Rental, priceRange: [number, number]): boolean => {
  return rental.nightlyPrice >= priceRange[0] && rental.nightlyPrice <= priceRange[1];
};

export const filterByCity = (rental: Rental, city: string): boolean => {
  return city === '' || rental.city === city;
};

export const filterByAmenities = (rental: Rental, selectedAmenities: string[]): boolean => {
  if (selectedAmenities.length === 0) return true;
  return selectedAmenities.every(amenity => rental.amenities.includes(amenity));
};

export const filterByEnergyFeatures = (rental: Rental, selectedFeatures: string[]): boolean => {
  if (selectedFeatures.length === 0) return true;
  return selectedFeatures.every(feature => rental.energyFeatures.includes(feature));
};

export const filterByAccessibilityFeatures = (rental: Rental, selectedFeatures: string[]): boolean => {
  if (selectedFeatures.length === 0) return true;
  return selectedFeatures.every(feature => rental.accessibilityFeatures.includes(feature));
};

export const applyFilters = (rentals: Rental[], filters: FilterState): Rental[] => {
  return rentals.filter(rental => 
    filterByPrice(rental, filters.priceRange) &&
    filterByCity(rental, filters.selectedCity) &&
    filterByAmenities(rental, filters.selectedAmenities) &&
    filterByEnergyFeatures(rental, filters.selectedEnergyFeatures) &&
    filterByAccessibilityFeatures(rental, filters.selectedAccessibilityFeatures)
  );
};

export const getUniqueCities = (rentals: Rental[]): string[] => {
  return Array.from(new Set(rentals.map(rental => rental.city))).sort();
};

export const getPriceRange = (rentals: Rental[]): [number, number] => {
  const prices = rentals.map(rental => rental.nightlyPrice);
  return [Math.min(...prices), Math.max(...prices)];
};

export const getFilterSummary = (filters: FilterState, totalCount: number): string => {
  const activeFilters = [];
  
  if (filters.selectedCity) {
    activeFilters.push(`shahar: ${filters.selectedCity}`);
  }
  
  if (filters.selectedAmenities.length > 0) {
    activeFilters.push(`qulayliklar: ${filters.selectedAmenities.length}`);
  }
  
  if (filters.selectedEnergyFeatures.length > 0) {
    activeFilters.push(`energiya: ${filters.selectedEnergyFeatures.length}`);
  }
  
  if (filters.selectedAccessibilityFeatures.length > 0) {
    activeFilters.push(`accessibility: ${filters.selectedAccessibilityFeatures.length}`);
  }
  
  const filterText = activeFilters.length > 0 ? ` (${activeFilters.join(', ')})` : '';
  return `${totalCount} ta natija${filterText}`;
};