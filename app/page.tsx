import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Leaf, Users, MapPin, Star, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import rentalsData from '@/data/rentals.json';

const featuredRentals = rentalsData.slice(0, 3);

const features = [
  {
    icon: Leaf,
    title: 'Ekologik Toza',
    description: 'Barcha joylashuv o\'rinlari quyosh energiyasi va suv tejash tizimlari bilan ta\'minlangan'
  },
  {
    icon: Users,
    title: 'Mahalliy Hamjamiyat',
    description: 'Mahalliy biznes va hamjamiyatlarni qo\'llab-quvvatlaymiz'
  },
  {
    icon: MapPin,
    title: 'Premium Joylar',
    description: 'O\'zbekistonning eng go\'zal va tarixiy joylarida joylashgan'
  },
  {
    icon: Zap,
    title: 'Zamonaviy Qulayliklar',
    description: 'EV zaryadlash, Wi-Fi, va barcha zamonaviy qulayliklar'
  }
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-green-50 to-green-100 py-24 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="secondary" className="w-fit">
                  <Leaf className="w-4 h-4 mr-2" />
                  100% Ekologik Sertifikat
                </Badge>
                <h1 className="text-4xl md:text-6xl font-bold leading-tight text-foreground">
                  Ekologik Dam Olishni
                  <span className="text-primary block">Bugun Boshlang</span>
                </h1>
                <p className="text-xl text-muted-foreground max-w-lg">
                  O'zbekistonda barqaror turizm va ekologik dam olish uchun eng yaxshi joylarni kashf eting. 
                  Quyosh energiyasi, suvni tejash va zamonaviy qulayliklar bilan.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="text-lg px-8">
                  <Link href="/rentals">
                    Ijaralarni Ko'rish
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="text-lg px-8">
                  <Link href="/packages">Paketlarni O'rganish</Link>
                </Button>
              </div>

              <div className="flex items-center gap-8 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-500 fill-current" />
                  <span className="font-semibold">4.8/5</span>
                  <span>reyting</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  <span className="font-semibold">1000+</span>
                  <span>mamnun mijoz</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg"
                  alt="Ekologik villa tabiat muhitida"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary rounded-full flex items-center justify-center shadow-lg">
                <Leaf className="w-12 h-12 text-primary-foreground" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-background">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Nima Uchun Green Stay?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Bizning barqaror turizm yondashuvimiz tabiatni himoya qiladi va mahalliy hamjamiyatni qo'llab-quvvatlaydi
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-0 shadow-md hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center space-y-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                    <feature.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Rentals */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="flex items-center justify-between mb-12">
            <div className="space-y-2">
              <h2 className="text-3xl md:text-4xl font-bold">Mashhur Ijaralar</h2>
              <p className="text-muted-foreground">Mijozlarimiz eng ko'p tanlaydigan ekologik joylar</p>
            </div>
            <Button asChild variant="outline">
              <Link href="/rentals">
                Barchasini Ko'rish
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredRentals.map((rental) => (
              <Card key={rental.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-48">
                  <Image
                    src="https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg"
                    alt={rental.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary" className="bg-background/90">
                      <Star className="w-3 h-3 mr-1 fill-current text-yellow-500" />
                      {rental.rating}
                    </Badge>
                  </div>
                </div>
                
                <CardContent className="p-6 space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{rental.name}</h3>
                    <div className="flex items-center text-muted-foreground mb-2">
                      <MapPin className="w-4 h-4 mr-1" />
                      {rental.city}
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {rental.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {rental.energyFeatures.slice(0, 2).map((feature) => (
                      <Badge key={feature} variant="secondary" className="text-xs bg-green-100 text-green-800">
                        {feature}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t">
                    <div>
                      <span className="text-2xl font-bold">${rental.nightlyPrice}</span>
                      <span className="text-sm text-muted-foreground ml-1">/kecha</span>
                    </div>
                    <Button asChild size="sm">
                      <Link href={`/rentals/${rental.id}`}>Ko'rish</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-4xl text-center space-y-8">
          <h2 className="text-3xl md:text-4xl font-bold">
            Ekologik Sayohatni Hozir Boshlang
          </h2>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            O'zbekistonning eng go'zal joylarida barqaror turizm tajribasini boshdan kechiring. 
            Bizning maxsus paketlarimiz bilan tabiatni himoya qiling.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary" className="text-lg px-8">
              <Link href="/packages">
                Paketlarni Tanlash
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-lg px-8 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              <Link href="/contact">Maslahat Olish</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}