import {
  filterByPrice,
  filterByCity,
  filterByAmenities,
  filterByEnergyFeatures,
  filterByAccessibilityFeatures,
  applyFilters,
  getUniqueCities,
  getPriceRange,
  getFilterSummary,
  type Rental,
  type FilterState
} from '../lib/filterUtils';

const mockRentals: Rental[] = [
  {
    id: '1',
    name: 'Test Villa',
    city: 'Toshkent',
    lat: 41.2995,
    lng: 69.2401,
    nightlyPrice: 100,
    photos: [],
    amenities: ['wifi', 'kitchen'],
    energyFeatures: ['solar', 'water-saving'],
    accessibilityFeatures: ['wheelchair-access'],
    rating: 4.5,
    description: 'Test description',
    maxGuests: 4,
    bedrooms: 2,
    bathrooms: 1
  },
  {
    id: '2',
    name: 'Test House',
    city: 'Samarqand',
    lat: 39.6270,
    lng: 66.9750,
    nightlyPrice: 150,
    photos: [],
    amenities: ['wifi', 'parking'],
    energyFeatures: ['ev-charging'],
    accessibilityFeatures: ['visual-aid'],
    rating: 4.2,
    description: 'Test description',
    maxGuests: 6,
    bedrooms: 3,
    bathrooms: 2
  }
];

describe('filterUtils', () => {
  describe('filterByPrice', () => {
    test('should filter rentals within price range', () => {
      expect(filterByPrice(mockRentals[0], [80, 120])).toBe(true);
      expect(filterByPrice(mockRentals[0], [120, 200])).toBe(false);
    });
  });

  describe('filterByCity', () => {
    test('should filter rentals by city', () => {
      expect(filterByCity(mockRentals[0], 'Toshkent')).toBe(true);
      expect(filterByCity(mockRentals[0], 'Samarqand')).toBe(false);
      expect(filterByCity(mockRentals[0], '')).toBe(true);
    });
  });

  describe('filterByAmenities', () => {
    test('should filter rentals by amenities', () => {
      expect(filterByAmenities(mockRentals[0], ['wifi'])).toBe(true);
      expect(filterByAmenities(mockRentals[0], ['wifi', 'kitchen'])).toBe(true);
      expect(filterByAmenities(mockRentals[0], ['wifi', 'parking'])).toBe(false);
      expect(filterByAmenities(mockRentals[0], [])).toBe(true);
    });
  });

  describe('filterByEnergyFeatures', () => {
    test('should filter rentals by energy features', () => {
      expect(filterByEnergyFeatures(mockRentals[0], ['solar'])).toBe(true);
      expect(filterByEnergyFeatures(mockRentals[0], ['solar', 'water-saving'])).toBe(true);
      expect(filterByEnergyFeatures(mockRentals[0], ['ev-charging'])).toBe(false);
      expect(filterByEnergyFeatures(mockRentals[0], [])).toBe(true);
    });
  });

  describe('filterByAccessibilityFeatures', () => {
    test('should filter rentals by accessibility features', () => {
      expect(filterByAccessibilityFeatures(mockRentals[0], ['wheelchair-access'])).toBe(true);
      expect(filterByAccessibilityFeatures(mockRentals[0], ['visual-aid'])).toBe(false);
      expect(filterByAccessibilityFeatures(mockRentals[0], [])).toBe(true);
    });
  });

  describe('applyFilters', () => {
    test('should apply multiple filters correctly', () => {
      const filters: FilterState = {
        priceRange: [90, 110],
        selectedCity: 'Toshkent',
        selectedAmenities: ['wifi'],
        selectedEnergyFeatures: ['solar'],
        selectedAccessibilityFeatures: []
      };

      const result = applyFilters(mockRentals, filters);
      expect(result).toHaveLength(1);
      expect(result[0].id).toBe('1');
    });
  });

  describe('getUniqueCities', () => {
    test('should return unique cities sorted', () => {
      const cities = getUniqueCities(mockRentals);
      expect(cities).toEqual(['Samarqand', 'Toshkent']);
    });
  });

  describe('getPriceRange', () => {
    test('should return min and max prices', () => {
      const priceRange = getPriceRange(mockRentals);
      expect(priceRange).toEqual([100, 150]);
    });
  });

  describe('getFilterSummary', () => {
    test('should generate correct filter summary', () => {
      const filters: FilterState = {
        priceRange: [50, 200],
        selectedCity: 'Toshkent',
        selectedAmenities: ['wifi', 'kitchen'],
        selectedEnergyFeatures: [],
        selectedAccessibilityFeatures: []
      };

      const summary = getFilterSummary(filters, 5);
      expect(summary).toContain('5 ta natija');
      expect(summary).toContain('shahar: Toshkent');
      expect(summary).toContain('qulayliklar: 2');
    });

    test('should handle empty filters', () => {
      const filters: FilterState = {
        priceRange: [50, 200],
        selectedCity: '',
        selectedAmenities: [],
        selectedEnergyFeatures: [],
        selectedAccessibilityFeatures: []
      };

      const summary = getFilterSummary(filters, 10);
      expect(summary).toBe('10 ta natija');
    });
  });
});