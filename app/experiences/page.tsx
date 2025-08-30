import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Users, Clock, Star, ArrowRight, Leaf, Camera, Mountain, Utensils } from 'lucide-react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import partnersData from '@/data/partners.json';

const experiences = [
  {
    id: 'chimgan-hiking',
    title: 'Chimgon Tog\'larida Piyoda Sayohat',
    location: 'Chimgon',
    duration: '1 kun',
    participants: '2-8',
    price: 45,
    rating: 4.9,
    image: 'https://images.pexels.com/photos/1591447/pexels-photo-1591447.jpeg',
    description: 'Chimgon tog\'larining go\'zal manzarasi va toza havodan bahramand bo\'ling',
    tags: ['Tabiat', 'Sport', 'Fotografiya'],
    difficulty: 'O\'rta'
  },
  {
    id: 'samarkand-culture',
    title: 'Samarqand Madaniy Tur',
    location: 'Samarqand',
    duration: '4 soat',
    participants: '1-15',
    price: 35,
    rating: 4.8,
    image: 'https://images.pexels.com/photos/3889742/pexels-photo-3889742.jpeg',
    description: 'Samarqandning tarixiy joylarini va hunarmandchilik an\'analarini o\'rganing',
    tags: ['Tarix', 'Madaniyat', 'San\'at'],
    difficulty: 'Oson'
  },
  {
    id: 'bukhara-food-tour',
    title: 'Buxoro Culinary Safari',
    location: 'Buxoro',
    duration: '3 soat',
    participants: '2-10',
    price: 55,
    rating: 4.7,
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg',
    description: 'Buxoroning an\'anaviy taomlarini tatib ko\'ring va tayyorlashni o\'rganing',
    tags: ['Ovqat', 'An\'ana', 'Master klass'],
    difficulty: 'Oson'
  },
  {
    id: 'desert-camping',
    title: 'Cho\'l Safari va Tungi Lager',
    location: 'Qizilqum',
    duration: '2 kun',
    participants: '4-12',
    price: 120,
    rating: 4.6,
    image: 'https://images.pexels.com/photos/1840608/pexels-photo-1840608.jpeg',
    description: 'Qizilqum cho\'lida unutilmas safari va yulduzlar ostida tunash',
    tags: ['Safari', 'Camping', 'Yulduzlar'],
    difficulty: 'Qiyin'
  },
  {
    id: 'tashkent-green-tour',
    title: 'Toshkent Ekologik Shahar Turi',
    location: 'Toshkent',
    duration: '5 soat',
    participants: '1-20',
    price: 25,
    rating: 4.4,
    image: 'https://images.pexels.com/photos/1447299/pexels-photo-1447299.jpeg',
    description: 'Poytaxtning ekologik joylarini va yashil maydonlarini kashf eting',
    tags: ['Shahar', 'Ekologiya', 'Bog\'lar'],
    difficulty: 'Oson'
  },
  {
    id: 'ferghana-crafts',
    title: 'Farg\'ona Hunarmandchilik Majmuasi',
    location: 'Farg\'ona',
    duration: '6 soat',
    participants: '2-8',
    price: 65,
    rating: 4.9,
    image: 'https://images.pexels.com/photos/1367105/pexels-photo-1367105.jpeg',
    description: 'Farg\'ona vodiysidagi hunarmandchilik an\'analarini o\'rganing',
    tags: ['Hunarmuchilik', 'An\'ana', 'Sovg\'alar'],
    difficulty: 'Oson'
  }
];

const categoryIcons = {
  transport: Users,
  food: Utensils,
  activities: Mountain,
  culture: Camera
};

export default function ExperiencesPage() {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="py-16 px-4 bg-gradient-to-br from-green-50 to-green-100">
        <div className="container mx-auto max-w-6xl text-center space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold">Ekologik Tajribalar</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            O'zbekistonning go'zal tabiatini va boy madaniyatini barqaror turizm orqali kashf eting. 
            Mahalliy hamjamiyat bilan birga unutilmas xotiralar yarating.
          </p>
        </div>
      </section>

      {/* Experiences Grid */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold">Mavjud Tajribalar</h2>
              <p className="text-xl text-muted-foreground">
                Har bir tajriba ekologik tamoyillarga asoslanadi va mahalliy hamjamiyatni qo'llab-quvvatlaydi
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {experiences.map((experience) => (
                <Card key={experience.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative h-48">
                    <Image
                      src={experience.image}
                      alt={experience.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge variant="secondary" className="bg-background/90">
                        <Star className="w-3 h-3 mr-1 fill-current text-yellow-500" />
                        {experience.rating}
                      </Badge>
                    </div>
                    <div className="absolute top-4 right-4">
                      <Badge 
                        variant="secondary" 
                        className={`bg-background/90 ${
                          experience.difficulty === 'Oson' ? 'text-green-700' :
                          experience.difficulty === 'O\'rta' ? 'text-yellow-700' :
                          'text-red-700'
                        }`}
                      >
                        {experience.difficulty}
                      </Badge>
                    </div>
                  </div>
                  
                  <CardContent className="p-6 space-y-4">
                    <div>
                      <h3 className="text-xl font-semibold mb-2 line-clamp-2">{experience.title}</h3>
                      <div className="flex items-center text-sm text-muted-foreground mb-2">
                        <MapPin className="w-4 h-4 mr-1" />
                        {experience.location}
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {experience.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {experience.duration}
                      </div>
                      <div className="flex items-center">
                        <Users className="w-4 h-4 mr-1" />
                        {experience.participants} kishi
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {experience.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>

                  <CardFooter className="px-6 pb-6 pt-0">
                    <div className="flex items-center justify-between w-full">
                      <div>
                        <span className="text-2xl font-bold">${experience.price}</span>
                        <span className="text-sm text-muted-foreground ml-1">/kishi</span>
                      </div>
                      <Button size="sm">
                        Band Qilish
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold">Bizning Hamkorlar</h2>
              <p className="text-xl text-muted-foreground">
                Mahalliy biznes va tashkilotlar bilan hamkorlikda sifatli xizmat ko'rsatamiz
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {partnersData.map((partner) => {
                const Icon = categoryIcons[partner.category as keyof typeof categoryIcons] || Leaf;
                return (
                  <Card key={partner.id} className="p-6 text-center hover:shadow-md transition-shadow">
                    <CardContent className="space-y-4 p-0">
                      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                        <Icon className="w-8 h-8 text-primary" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="font-semibold text-lg">{partner.name}</h3>
                        <p className="text-sm text-muted-foreground">{partner.description}</p>
                      </div>
                      <div className="space-y-2">
                        <div className="text-xs text-muted-foreground font-medium">
                          XIZMATLAR:
                        </div>
                        <div className="flex flex-wrap gap-1 justify-center">
                          {partner.services.slice(0, 2).map((service) => (
                            <Badge key={service} variant="secondary" className="text-xs">
                              {service}
                            </Badge>
                          ))}
                          {partner.services.length > 2 && (
                            <Badge variant="secondary" className="text-xs">
                              +{partner.services.length - 2}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-4xl text-center space-y-8">
          <h2 className="text-3xl md:text-4xl font-bold">
            O'zingizga Mos Tajribani Tanlang
          </h2>
          <p className="text-xl opacity-90">
            Ekologik turizm orqali O'zbekistonning go'zal tabiatini kashf eting 
            va mahalliy hamjamiyatni qo'llab-quvvatlang
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary" className="text-lg px-8">
              <Link href="/contact">
                Maxsus Tur Buyurtma Qilish
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-lg px-8 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              <Link href="/packages">Paketlarni Ko'rish</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}