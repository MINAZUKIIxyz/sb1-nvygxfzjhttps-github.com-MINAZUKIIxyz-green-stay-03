import Image from 'next/image';
import Link from 'next/link';
import { Star, MapPin, Users, Bed, Bath, Wifi, Car, Leaf, Zap, Accessibility } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Rental } from '@/lib/filterUtils';

interface RentalCardProps {
  rental: Rental;
  highlighted?: boolean;
}

const getAmenityIcon = (amenity: string) => {
  const icons = {
    wifi: Wifi,
    parking: Car,
    kitchen: Leaf,
    garden: Leaf,
    terrace: Leaf,
    spa: Leaf,
    gym: Leaf,
    fireplace: Leaf,
    library: Leaf,
    'outdoor-kitchen': Leaf,
    'common-area': Users,
    concierge: Users,
    courtyard: Leaf
  };
  return icons[amenity as keyof typeof icons] || Leaf;
};

const getEnergyIcon = (feature: string) => {
  const icons = {
    solar: Leaf,
    'water-saving': Leaf,
    'ev-charging': Zap,
    'energy-efficient': Zap,
    'smart-home': Zap
  };
  return icons[feature as keyof typeof icons] || Leaf;
};

const getAccessibilityIcon = (feature: string) => {
  return Accessibility;
};

export default function RentalCard({ rental, highlighted = false }: RentalCardProps) {
  return (
    <Card className={`overflow-hidden transition-all duration-300 hover:shadow-lg ${
      highlighted ? 'ring-2 ring-primary shadow-lg' : ''
    }`} id={`rental-${rental.id}`}>
      <div className="relative h-48">
        <Image
          src={rental.photos[0] || '/images/placeholder-rental.jpg'}
          alt={rental.name}
          fill
          className="object-cover"
          loading="lazy"
        />
        <div className="absolute top-2 right-2">
          <Badge variant="secondary" className="bg-background/90">
            <Star className="w-3 h-3 mr-1 fill-current text-yellow-500" />
            {rental.rating}
          </Badge>
        </div>
      </div>
      
      <CardContent className="p-4">
        <div className="space-y-3">
          <div>
            <h3 className="font-semibold text-lg line-clamp-1">{rental.name}</h3>
            <div className="flex items-center text-sm text-muted-foreground mt-1">
              <MapPin className="w-4 h-4 mr-1" />
              {rental.city}
            </div>
          </div>

          <p className="text-sm text-muted-foreground line-clamp-2">
            {rental.description}
          </p>

          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center">
              <Users className="w-4 h-4 mr-1" />
              {rental.maxGuests}
            </div>
            <div className="flex items-center">
              <Bed className="w-4 h-4 mr-1" />
              {rental.bedrooms}
            </div>
            <div className="flex items-center">
              <Bath className="w-4 h-4 mr-1" />
              {rental.bathrooms}
            </div>
          </div>

          {/* Amenities */}
          <div className="flex flex-wrap gap-1">
            {rental.amenities.slice(0, 3).map((amenity) => {
              const Icon = getAmenityIcon(amenity);
              return (
                <Badge key={amenity} variant="outline" className="text-xs">
                  <Icon className="w-3 h-3 mr-1" />
                  {amenity}
                </Badge>
              );
            })}
            {rental.amenities.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{rental.amenities.length - 3}
              </Badge>
            )}
          </div>

          {/* Energy Features */}
          {rental.energyFeatures.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {rental.energyFeatures.slice(0, 2).map((feature) => {
                const Icon = getEnergyIcon(feature);
                return (
                  <Badge key={feature} variant="secondary" className="text-xs bg-green-100 text-green-800">
                    <Icon className="w-3 h-3 mr-1" />
                    {feature}
                  </Badge>
                );
              })}
              {rental.energyFeatures.length > 2 && (
                <Badge variant="secondary" className="text-xs bg-green-100 text-green-800">
                  +{rental.energyFeatures.length - 2}
                </Badge>
              )}
            </div>
          )}

          {/* Accessibility Features */}
          {rental.accessibilityFeatures.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {rental.accessibilityFeatures.map((feature) => {
                const Icon = getAccessibilityIcon(feature);
                return (
                  <Badge key={feature} variant="secondary" className="text-xs bg-blue-100 text-blue-800">
                    <Icon className="w-3 h-3 mr-1" />
                    {feature}
                  </Badge>
                );
              })}
            </div>
          )}

          <div className="flex items-center justify-between pt-2 border-t">
            <div>
              <span className="text-2xl font-bold">${rental.nightlyPrice}</span>
              <span className="text-sm text-muted-foreground ml-1">/ kecha</span>
            </div>
            <Link
              href={`/rentals/${rental.id}`}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-md text-sm font-medium transition-colors"
            >
              Ko'rish
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}