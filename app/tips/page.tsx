import Image from 'next/image';
import Link from 'next/link';
import { Calendar, Clock, ArrowRight, Leaf, Droplet, Car, Trash2, Utensils } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import tipsData from '@/data/tips.json';

const categoryIcons = {
  conservation: Droplet,
  transport: Car,
  food: Utensils,
  waste: Trash2
};

const categoryColors = {
  conservation: 'bg-blue-100 text-blue-800',
  transport: 'bg-green-100 text-green-800',
  food: 'bg-orange-100 text-orange-800',
  waste: 'bg-purple-100 text-purple-800'
};

const categoryLabels = {
  conservation: 'Tejash',
  transport: 'Transport',
  food: 'Ovqat',
  waste: 'Chiqindilar'
};

const additionalTips = [
  {
    id: 'accommodation-tips',
    title: 'Ekologik Turar Joylar Tanlash',
    category: 'conservation',
    excerpt: 'Qanday qilib barqaror mehmonxonalar va turar joylarni tanlash',
    image: 'https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg',
    readTime: '4 min',
    publishedAt: '2024-01-20'
  },
  {
    id: 'packing-guide',
    title: 'Ekologik Sayohat Uchun Yig\'ilish',
    category: 'waste',
    excerpt: 'Zero waste tamoyillariga asoslanib sayohatga tayyorgarlik',
    image: 'https://images.pexels.com/photos/1020016/pexels-photo-1020016.jpeg',
    readTime: '3 min',
    publishedAt: '2024-01-18'
  },
  {
    id: 'cultural-respect',
    title: 'Mahalliy Madaniyatni Hurmat Qilish',
    category: 'conservation',
    excerpt: 'Sayohat paytida mahalliy an\'ana va madaniyatni qanday hurmat qilish',
    image: 'https://images.pexels.com/photos/3889742/pexels-photo-3889742.jpeg',
    readTime: '5 min',
    publishedAt: '2024-01-16'
  }
];

export default function TipsPage() {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="py-16 px-4 bg-gradient-to-br from-green-50 to-green-100">
        <div className="container mx-auto max-w-6xl text-center space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold">Ekologik Sayohat Maslahatlari</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Barqaror turizm bo'yicha foydali maslahatlar va ko'rsatmalar. Sayohat paytida 
            tabiatni himoya qilish va mahalliy hamjamiyatni qo'llab-quvvatlash usullari.
          </p>
        </div>
      </section>

      {/* Featured Tips */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold">Asosiy Maslahatlar</h2>
              <p className="text-xl text-muted-foreground">
                Ekologik sayohat uchun eng muhim maslahatlar va amaliy ko'rsatmalar
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {tipsData.map((tip, index) => {
                const Icon = categoryIcons[tip.category as keyof typeof categoryIcons] || Leaf;
                const colorClass = categoryColors[tip.category as keyof typeof categoryColors] || 'bg-gray-100 text-gray-800';
                const categoryLabel = categoryLabels[tip.category as keyof typeof categoryLabels] || tip.category;

                return (
                  <Card key={tip.id} className={`overflow-hidden hover:shadow-lg transition-shadow ${index === 0 ? 'lg:col-span-2' : ''}`}>
                    {index === 0 && (
                      <div className="relative h-64 lg:h-80">
                        <Image
                          src="https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg"
                          alt={tip.title}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-black/20"></div>
                        <div className="absolute top-4 left-4">
                          <Badge className={colorClass}>
                            <Icon className="w-3 h-3 mr-1" />
                            {categoryLabel}
                          </Badge>
                        </div>
                      </div>
                    )}
                    
                    <CardContent className={`${index === 0 ? 'p-8' : 'p-6'} space-y-4`}>
                      {index !== 0 && (
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary" className={colorClass}>
                            <Icon className="w-3 h-3 mr-1" />
                            {categoryLabel}
                          </Badge>
                        </div>
                      )}

                      <div className="space-y-3">
                        <h3 className={`font-bold ${index === 0 ? 'text-2xl md:text-3xl' : 'text-xl'}`}>
                          {tip.title}
                        </h3>
                        <p className={`text-muted-foreground ${index === 0 ? 'text-lg' : 'text-sm'}`}>
                          {tip.excerpt}
                        </p>
                        
                        {tip.content && (
                          <p className={`${index === 0 ? 'text-base' : 'text-sm'}`}>
                            {tip.content}
                          </p>
                        )}
                      </div>

                      {tip.tips && (
                        <div className="space-y-3">
                          <h4 className="font-semibold">Amaliy maslahatlar:</h4>
                          <ul className="space-y-2">
                            {tip.tips.map((tipItem, tipIndex) => (
                              <li key={tipIndex} className="flex items-start gap-2 text-sm">
                                <Leaf className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                                <span>{tipItem}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-4 border-t text-sm text-muted-foreground">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {new Date(tip.publishedAt).toLocaleDateString('uz-UZ')}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            3 daq o'qish
                          </div>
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

      {/* Additional Tips */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold">Qo'shimcha Maslahatlar</h2>
              <p className="text-xl text-muted-foreground">
                Barqaror sayohat bo'yicha boshqa foydali maqolalar
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {additionalTips.map((tip) => {
                const Icon = categoryIcons[tip.category as keyof typeof categoryIcons] || Leaf;
                const colorClass = categoryColors[tip.category as keyof typeof categoryColors] || 'bg-gray-100 text-gray-800';
                const categoryLabel = categoryLabels[tip.category as keyof typeof categoryLabels] || tip.category;

                return (
                  <Card key={tip.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="relative h-48">
                      <Image
                        src={tip.image}
                        alt={tip.title}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute top-4 left-4">
                        <Badge className={colorClass}>
                          <Icon className="w-3 h-3 mr-1" />
                          {categoryLabel}
                        </Badge>
                      </div>
                    </div>
                    
                    <CardContent className="p-6 space-y-4">
                      <div className="space-y-3">
                        <h3 className="text-xl font-bold line-clamp-2">{tip.title}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-3">
                          {tip.excerpt}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t text-sm text-muted-foreground">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {new Date(tip.publishedAt).toLocaleDateString('uz-UZ')}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {tip.readTime}
                          </div>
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

      {/* Newsletter Signup */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="p-8 text-center space-y-6">
              <div className="space-y-4">
                <h2 className="text-3xl md:text-4xl font-bold">
                  Yangi Maslahatlardan Xabardor Bo'ling
                </h2>
                <p className="text-xl opacity-90">
                  Ekologik turizm bo'yicha eng so'nggi maslahatlar va yangiliklar uchun 
                  bizning pochta ro'yxatimizga obuna bo'ling.
                </p>
              </div>

              <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Email manzilingizni kiriting"
                  className="flex-1 px-4 py-3 rounded-md text-foreground"
                  required
                />
                <Button type="submit" variant="secondary" className="whitespace-nowrap">
                  Obuna Bo'lish
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </form>

              <p className="text-sm opacity-75">
                Har hafta foydali maslahatlar va maxsus takliflar. 
                Istalgan vaqtda obunani bekor qilishingiz mumkin.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}