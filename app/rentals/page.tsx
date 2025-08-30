'use client';

import { useState, useEffect, useMemo } from 'react';
import dynamic from 'next/dynamic';
import RentalCard from '@/components/RentalCard';
import RentalFilters from '@/components/RentalFilters';
import { applyFilters, getUniqueCities, getPriceRange, type FilterState, type Rental } from '@/lib/filterUtils';
import rentalsData from '@/data/rentals.json';

// Dynamic import for the map to avoid SSR issues
const RentalsMap = dynamic(() => import('@/components/RentalsMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[500px] bg-muted rounded-lg flex items-center justify-center">
      <p>Xarita yuklanmoqda...</p>
    </div>
  )
});

export default function RentalsPage() {
  const [rentals] = useState<Rental[]>(rentalsData as Rental[]);
  const [highlightedRental, setHighlightedRental] = useState<string>('');
  
  const cities = useMemo(() => getUniqueCities(rentals), [rentals]);
  const priceRange = useMemo(() => getPriceRange(rentals), [rentals]);
  
  const [filters, setFilters] = useState<FilterState>({
    priceRange,
    selectedCity: '',
    selectedAmenities: [],
    selectedEnergyFeatures: [],
    selectedAccessibilityFeatures: [],
  });

  const filteredRentals = useMemo(() => 
    applyFilters(rentals, filters), 
    [rentals, filters]
  );

  const handleMarkerClick = (rentalId: string) => {
    setHighlightedRental(rentalId);
    // Scroll to the rental card
    const element = document.getElementById(`rental-${rentalId}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleCardHover = (rentalId: string | null) => {
    setHighlightedRental(rentalId || '');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="space-y-8">
        {/* Header */}
        <div className="space-y-4">
          <h1 className="text-4xl font-bold">Ekologik Ijaralar</h1>
          <p className="text-xl text-muted-foreground">
            O'zbekistondagi eng yaxshi ekologik dam olish joylarini toping
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <RentalFilters
              filters={filters}
              onFiltersChange={setFilters}
              cities={cities}
              priceRange={priceRange}
              resultsCount={filteredRentals.length}
            />
          </div>

          {/* Map and Results */}
          <div className="lg:col-span-3 space-y-8">
            {/* Map */}
            <div className="w-full">
              <h2 className="text-xl font-semibold mb-4">Xaritada Ko'rish</h2>
              <RentalsMap
                rentals={filteredRentals}
                onMarkerClick={handleMarkerClick}
                highlightedRental={highlightedRental}
              />
            </div>

            {/* Results */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">
                  Natijalar ({filteredRentals.length})
                </h2>
                <select className="border border-border rounded-md px-3 py-2 text-sm">
                  <option>Narx bo'yicha tartiblash</option>
                  <option>Reyting bo'yicha</option>
                  <option>Masofaga qarab</option>
                </select>
              </div>

              {filteredRentals.length === 0 ? (
                <div className="text-center py-12 space-y-4">
                  <p className="text-xl text-muted-foreground">
                    Sizning filterlaringizga mos natija topilmadi
                  </p>
                  <p className="text-muted-foreground">
                    Filter sozlamalarini o'zgartirib, qayta urinib ko'ring
                  </p>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredRentals.map((rental) => (
                    <div
                      key={rental.id}
                      onMouseEnter={() => handleCardHover(rental.id)}
                      onMouseLeave={() => handleCardHover(null)}
                    >
                      <RentalCard
                        rental={rental}
                        highlighted={highlightedRental === rental.id}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}