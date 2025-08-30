import { Check, Star, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import packagesData from '@/data/packages.json';
import Link from 'next/link';

const colorClasses = {
  emerald: 'bg-emerald-500',
  blue: 'bg-blue-500',
  purple: 'bg-purple-500',
  orange: 'bg-orange-500'
};

const colorVariants = {
  emerald: 'from-emerald-50 to-emerald-100',
  blue: 'from-blue-50 to-blue-100',
  purple: 'from-purple-50 to-purple-100',
  orange: 'from-orange-50 to-orange-100'
};

export default function PackagesPage() {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="py-16 px-4 bg-gradient-to-br from-green-50 to-green-100">
        <div className="container mx-auto max-w-6xl text-center space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold">Ekologik Turizm Paketlari</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Har xil ehtiyoj va byudjetga mos keladigan ekologik dam olish paketlarini tanlang. 
            Barcha paketlarimiz barqaror turizm tamoyillariga asoslanadi.
          </p>
        </div>
      </section>

      {/* Packages */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {packagesData.map((pkg) => (
              <Card 
                key={pkg.id} 
                className={`relative overflow-hidden ${pkg.popular ? 'ring-2 ring-primary' : ''}`}
              >
                {pkg.popular && (
                  <div className="absolute top-0 right-0">
                    <Badge className="rounded-bl-lg rounded-tr-lg">
                      <Star className="w-3 h-3 mr-1 fill-current" />
                      Mashhur
                    </Badge>
                  </div>
                )}

                <CardHeader className="text-center space-y-4">
                  <div className={`w-16 h-16 ${colorClasses[pkg.color as keyof typeof colorClasses]} rounded-full mx-auto`}></div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold">{pkg.name}</h3>
                    <p className="text-muted-foreground text-sm">{pkg.description}</p>
                  </div>
                  <div className="space-y-1">
                    {pkg.price ? (
                      <>
                        <div className="text-4xl font-bold">${pkg.price}</div>
                        <div className="text-muted-foreground text-sm">{pkg.duration}</div>
                      </>
                    ) : (
                      <>
                        <div className="text-2xl font-bold">Maxsus narx</div>
                        <div className="text-muted-foreground text-sm">{pkg.duration}</div>
                      </>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <ul className="space-y-3">
                    {pkg.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter className="pt-6">
                  {pkg.id === 'custom' ? (
                    <Button asChild className="w-full" variant="outline">
                      <Link href="/contact">
                        Maxsus Taklif Olish
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Link>
                    </Button>
                  ) : (
                    <Button asChild className="w-full">
                      <Link href={`/contact?package=${pkg.id}`}>
                        Tanlash
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Link>
                    </Button>
                  )}
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Package Comparison */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Paketlarni Solishtirib Ko'ring</h2>
            <p className="text-xl text-muted-foreground">
              Qaysi paket sizga eng mos kelishini aniqlang
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full bg-background rounded-lg overflow-hidden shadow-md">
              <thead className="bg-muted">
                <tr>
                  <th className="text-left p-4 font-semibold">Xususiyat</th>
                  <th className="text-center p-4 font-semibold">Asosiy</th>
                  <th className="text-center p-4 font-semibold">O'rta</th>
                  <th className="text-center p-4 font-semibold">Premium</th>
                  <th className="text-center p-4 font-semibold">Maxsus</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t">
                  <td className="p-4 font-medium">Ekologik joylashuv</td>
                  <td className="text-center p-4"><Check className="w-5 h-5 text-primary mx-auto" /></td>
                  <td className="text-center p-4"><Check className="w-5 h-5 text-primary mx-auto" /></td>
                  <td className="text-center p-4"><Check className="w-5 h-5 text-primary mx-auto" /></td>
                  <td className="text-center p-4"><Check className="w-5 h-5 text-primary mx-auto" /></td>
                </tr>
                <tr className="border-t bg-muted/30">
                  <td className="p-4 font-medium">Transport xizmati</td>
                  <td className="text-center p-4"><Check className="w-5 h-5 text-muted-foreground mx-auto" /></td>
                  <td className="text-center p-4"><Check className="w-5 h-5 text-primary mx-auto" /></td>
                  <td className="text-center p-4"><Check className="w-5 h-5 text-primary mx-auto" /></td>
                  <td className="text-center p-4"><Check className="w-5 h-5 text-primary mx-auto" /></td>
                </tr>
                <tr className="border-t">
                  <td className="p-4 font-medium">Ovqatlanish</td>
                  <td className="text-center p-4 text-sm">Asosiy</td>
                  <td className="text-center p-4 text-sm">To'liq</td>
                  <td className="text-center p-4 text-sm">Premium</td>
                  <td className="text-center p-4 text-sm">Maxsus</td>
                </tr>
                <tr className="border-t bg-muted/30">
                  <td className="p-4 font-medium">Mahalliy turlar</td>
                  <td className="text-center p-4">-</td>
                  <td className="text-center p-4"><Check className="w-5 h-5 text-primary mx-auto" /></td>
                  <td className="text-center p-4"><Check className="w-5 h-5 text-primary mx-auto" /></td>
                  <td className="text-center p-4"><Check className="w-5 h-5 text-primary mx-auto" /></td>
                </tr>
                <tr className="border-t">
                  <td className="p-4 font-medium">Spa va wellness</td>
                  <td className="text-center p-4">-</td>
                  <td className="text-center p-4"><Check className="w-5 h-5 text-primary mx-auto" /></td>
                  <td className="text-center p-4"><Check className="w-5 h-5 text-primary mx-auto" /></td>
                  <td className="text-center p-4"><Check className="w-5 h-5 text-primary mx-auto" /></td>
                </tr>
                <tr className="border-t bg-muted/30">
                  <td className="p-4 font-medium">Shaxsiy maslahatchi</td>
                  <td className="text-center p-4">-</td>
                  <td className="text-center p-4">-</td>
                  <td className="text-center p-4"><Check className="w-5 h-5 text-primary mx-auto" /></td>
                  <td className="text-center p-4"><Check className="w-5 h-5 text-primary mx-auto" /></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center space-y-8">
          <h2 className="text-3xl md:text-4xl font-bold">
            O'zingizga Mos Paketni Tanlang
          </h2>
          <p className="text-xl text-muted-foreground">
            Savollaringiz bormi yoki qo'shimcha ma'lumot kerakmi? Biz sizga yordam beramiz!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="text-lg px-8">
              <Link href="/contact">
                Maslahat Olish
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-lg px-8">
              <Link href="/rentals">Ijaralarni Ko'rish</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}