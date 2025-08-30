'use client';

import { useState } from 'react';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { X } from 'lucide-react';
import type { FilterState } from '@/lib/filterUtils';

interface RentalFiltersProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  cities: string[];
  priceRange: [number, number];
  resultsCount: number;
}

const amenityOptions = [
  { id: 'wifi', label: 'Wi-Fi' },
  { id: 'kitchen', label: 'Oshxona' },
  { id: 'parking', label: 'To\'xtash' },
  { id: 'garden', label: 'Bog\'' },
  { id: 'terrace', label: 'Teras' },
  { id: 'spa', label: 'Spa' },
  { id: 'gym', label: 'Sport zali' },
];

const energyFeatureOptions = [
  { id: 'solar', label: 'Quyosh energiyasi' },
  { id: 'water-saving', label: 'Suvni tejash' },
  { id: 'ev-charging', label: 'EV zaryadlash' },
  { id: 'energy-efficient', label: 'Energiya tejamkor' },
];

const accessibilityOptions = [
  { id: 'wheelchair-access', label: 'Nogironlar aravachasi kirishi' },
  { id: 'visual-aid', label: 'Ko\'rish yordam beruvchilari' },
  { id: 'hearing-aid', label: 'Eshitish yordam beruvchilari' },
];

export default function RentalFilters({ 
  filters, 
  onFiltersChange, 
  cities, 
  priceRange,
  resultsCount 
}: RentalFiltersProps) {
  const updateFilters = (updates: Partial<FilterState>) => {
    onFiltersChange({ ...filters, ...updates });
  };

  const clearAllFilters = () => {
    onFiltersChange({
      priceRange,
      selectedCity: '',
      selectedAmenities: [],
      selectedEnergyFeatures: [],
      selectedAccessibilityFeatures: [],
    });
  };

  const hasActiveFilters = () => {
    return (
      filters.selectedCity !== '' ||
      filters.selectedAmenities.length > 0 ||
      filters.selectedEnergyFeatures.length > 0 ||
      filters.selectedAccessibilityFeatures.length > 0 ||
      filters.priceRange[0] !== priceRange[0] ||
      filters.priceRange[1] !== priceRange[1]
    );
  };

  const removeFilter = (type: string, value?: string) => {
    switch (type) {
      case 'city':
        updateFilters({ selectedCity: '' });
        break;
      case 'amenity':
        updateFilters({ 
          selectedAmenities: filters.selectedAmenities.filter(a => a !== value) 
        });
        break;
      case 'energy':
        updateFilters({ 
          selectedEnergyFeatures: filters.selectedEnergyFeatures.filter(f => f !== value) 
        });
        break;
      case 'accessibility':
        updateFilters({ 
          selectedAccessibilityFeatures: filters.selectedAccessibilityFeatures.filter(f => f !== value) 
        });
        break;
      case 'price':
        updateFilters({ priceRange });
        break;
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Filtrlar</CardTitle>
          {hasActiveFilters() && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearAllFilters}
              className="text-muted-foreground hover:text-foreground"
            >
              Barchasini tozalash
            </Button>
          )}
        </div>
        <p className="text-sm text-muted-foreground">
          {resultsCount} ta natija topildi
        </p>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Active Filters */}
        {hasActiveFilters() && (
          <div className="space-y-2">
            <Label className="text-sm font-medium">Faol filtrlar</Label>
            <div className="flex flex-wrap gap-2">
              {filters.selectedCity && (
                <Badge variant="secondary" className="cursor-pointer">
                  {filters.selectedCity}
                  <X 
                    className="w-3 h-3 ml-1" 
                    onClick={() => removeFilter('city')}
                  />
                </Badge>
              )}
              {filters.selectedAmenities.map(amenity => (
                <Badge key={amenity} variant="secondary" className="cursor-pointer">
                  {amenityOptions.find(a => a.id === amenity)?.label || amenity}
                  <X 
                    className="w-3 h-3 ml-1" 
                    onClick={() => removeFilter('amenity', amenity)}
                  />
                </Badge>
              ))}
              {filters.selectedEnergyFeatures.map(feature => (
                <Badge key={feature} variant="secondary" className="cursor-pointer bg-green-100 text-green-800">
                  {energyFeatureOptions.find(f => f.id === feature)?.label || feature}
                  <X 
                    className="w-3 h-3 ml-1" 
                    onClick={() => removeFilter('energy', feature)}
                  />
                </Badge>
              ))}
              {filters.selectedAccessibilityFeatures.map(feature => (
                <Badge key={feature} variant="secondary" className="cursor-pointer bg-blue-100 text-blue-800">
                  {accessibilityOptions.find(f => f.id === feature)?.label || feature}
                  <X 
                    className="w-3 h-3 ml-1" 
                    onClick={() => removeFilter('accessibility', feature)}
                  />
                </Badge>
              ))}
              {(filters.priceRange[0] !== priceRange[0] || filters.priceRange[1] !== priceRange[1]) && (
                <Badge variant="secondary" className="cursor-pointer">
                  ${filters.priceRange[0]} - ${filters.priceRange[1]}
                  <X 
                    className="w-3 h-3 ml-1" 
                    onClick={() => removeFilter('price')}
                  />
                </Badge>
              )}
            </div>
          </div>
        )}

        {/* Price Range */}
        <div className="space-y-3">
          <Label>Narx diapazoni (har kecha)</Label>
          <div className="px-2">
            <Slider
              value={filters.priceRange}
              onValueChange={(value) => updateFilters({ priceRange: value as [number, number] })}
              max={priceRange[1]}
              min={priceRange[0]}
              step={10}
              className="w-full"
            />
          </div>
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>${filters.priceRange[0]}</span>
            <span>${filters.priceRange[1]}</span>
          </div>
        </div>

        {/* City Selection */}
        <div className="space-y-3">
          <Label>Joylashuv</Label>
          <Select
            value={filters.selectedCity}
            onValueChange={(value) => updateFilters({ selectedCity: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Shaharni tanlang" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">Barcha shaharlar</SelectItem>
              {cities.map((city) => (
                <SelectItem key={city} value={city}>
                  {city}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Amenities */}
        <div className="space-y-3">
          <Label>Qulayliklar</Label>
          <div className="space-y-2">
            {amenityOptions.map((amenity) => (
              <div key={amenity.id} className="flex items-center space-x-2">
                <Checkbox
                  id={amenity.id}
                  checked={filters.selectedAmenities.includes(amenity.id)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      updateFilters({ 
                        selectedAmenities: [...filters.selectedAmenities, amenity.id] 
                      });
                    } else {
                      updateFilters({ 
                        selectedAmenities: filters.selectedAmenities.filter(a => a !== amenity.id) 
                      });
                    }
                  }}
                />
                <Label htmlFor={amenity.id} className="text-sm cursor-pointer">
                  {amenity.label}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Energy Features */}
        <div className="space-y-3">
          <Label>Ekologik xususiyatlar</Label>
          <div className="space-y-2">
            {energyFeatureOptions.map((feature) => (
              <div key={feature.id} className="flex items-center space-x-2">
                <Checkbox
                  id={feature.id}
                  checked={filters.selectedEnergyFeatures.includes(feature.id)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      updateFilters({ 
                        selectedEnergyFeatures: [...filters.selectedEnergyFeatures, feature.id] 
                      });
                    } else {
                      updateFilters({ 
                        selectedEnergyFeatures: filters.selectedEnergyFeatures.filter(f => f !== feature.id) 
                      });
                    }
                  }}
                />
                <Label htmlFor={feature.id} className="text-sm cursor-pointer">
                  {feature.label}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Accessibility Features */}
        <div className="space-y-3">
          <Label>Maxsus imkoniyatlar</Label>
          <div className="space-y-2">
            {accessibilityOptions.map((feature) => (
              <div key={feature.id} className="flex items-center space-x-2">
                <Checkbox
                  id={feature.id}
                  checked={filters.selectedAccessibilityFeatures.includes(feature.id)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      updateFilters({ 
                        selectedAccessibilityFeatures: [...filters.selectedAccessibilityFeatures, feature.id] 
                      });
                    } else {
                      updateFilters({ 
                        selectedAccessibilityFeatures: filters.selectedAccessibilityFeatures.filter(f => f !== feature.id) 
                      });
                    }
                  }}
                />
                <Label htmlFor={feature.id} className="text-sm cursor-pointer">
                  {feature.label}
                </Label>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}