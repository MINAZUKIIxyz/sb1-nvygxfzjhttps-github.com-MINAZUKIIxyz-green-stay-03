import Image from 'next/image';
import { Leaf, Users, Heart, Award, Target, Globe } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const values = [
  {
    icon: Leaf,
    title: 'Tabiatni Himoya Qilish',
    description: 'Har bir loyihamizda atrof-muhitni himoya qilish va barqarorlikni ta\'minlash'
  },
  {
    icon: Users,
    title: 'Mahalliy Hamjamiyat',
    description: 'Mahalliy biznes va hamjamiyatlarni qo\'llab-quvvatlash va rivojlantirish'
  },
  {
    icon: Heart,
    title: 'Mijoz Mamnuniyati',
    description: 'Har bir mijozga sifatli xizmat va unutilmas tajriba taqdim etish'
  },
  {
    icon: Award,
    title: 'Yuqori Sifat',
    description: 'Xalqaro standartlarga mos keladigan sifat va xizmat darajasi'
  }
];

const achievements = [
  { number: '1000+', label: 'Mamnun Mijozlar' },
  { number: '50+', label: 'Ekologik Joylashuv' },
  { number: '4.8/5', label: 'O\'rtacha Reyting' },
  { number: '95%', label: 'Qayta Tashrif' },
];

const sponsorshipBenefits = [
  'Brendingizni ekologik turizm bilan bog\'lash',
  'Keng mijoz bazasiga kirish imkoniyati',
  'CSR maqsadlaringizni qo\'llab-quvvatlash',
  'Marketing va reklama imkoniyatlari',
  'Ta\'lim va treninglar uyushtirish',
  'Hamkorlik loyihalarida ishtirok etish'
];

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-16 px-4 bg-gradient-to-br from-green-50 to-green-100">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="space-y-4">
                <Badge variant="secondary" className="w-fit">
                  <Globe className="w-4 h-4 mr-2" />
                  2020 yildan beri faoliyat
                </Badge>
                <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                  Bizning
                  <span className="text-primary block">Missiyamiz</span>
                </h1>
                <p className="text-xl text-muted-foreground">
                  O'zbekistonda barqaror turizm va ekologik dam olishni rivojlantirish orqali 
                  tabiatni himoya qilish va mahalliy hamjamiyatni qo'llab-quvvatlash.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg"
                  alt="Green Stay jamoasi"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12">
            <Card className="p-8">
              <CardContent className="space-y-6 p-0">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                  <Target className="w-8 h-8 text-primary" />
                </div>
                <div className="space-y-4">
                  <h2 className="text-2xl font-bold">Bizning Missiyamiz</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    O'zbekistonda ekologik turizm sohasini rivojlantirish va sayohatchilar uchun 
                    barqaror dam olish imkoniyatlarini yaratish. Biz tabiatni himoya qilish, 
                    mahalliy iqtisodiyotni qo'llab-quvvatlash va mijozlarimizga sifatli xizmat 
                    ko'rsatishni maqsad qilgan holda faoliyat yuritamiz.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="p-8">
              <CardContent className="space-y-6 p-0">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                  <Globe className="w-8 h-8 text-primary" />
                </div>
                <div className="space-y-4">
                  <h2 className="text-2xl font-bold">Bizning Viziramiz</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    O'zbekistonda ekologik turizm sohasidagi etakchi kompaniya bo'lish va 
                    mintaqada barqaror sayohat madaniyatini shakllantirishda muhim rol o'ynash. 
                    Biz kelajak avlodlar uchun toza tabiat va boy madaniy merosni saqlab qolishni istajmiz.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Bizning Qadriyatlarimiz</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Har bir qarorni qabul qilishda va xizmat ko'rsatishda quyidagi qadriyatlarga asoslanamiz
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
                <CardContent className="space-y-4 p-0">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                    <value.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Bizning Yutuqlarimiz</h2>
            <p className="text-xl text-muted-foreground">
              4 yillik faoliyat davomida erishgan natijalarimiz
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center space-y-2">
                <div className="text-4xl md:text-5xl font-bold text-primary">
                  {achievement.number}
                </div>
                <div className="text-muted-foreground font-medium">
                  {achievement.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team & Story */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">Bizning Hikoyamiz</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Green Stay 2020 yilda bir guruh yoshlar tomonidan asos solingan. Bizning asosiy 
                  maqsadimiz O'zbekistondagi go'zal tabiat va boy madaniy merosni saqlash bilan birga, 
                  zamonaviy sayohat tajribasini taqdim etish edi.
                </p>
                <p>
                  Bugun biz O'zbekistonning turli hududlarida 50 dan ortiq ekologik joylashuvga ega 
                  bo'lib, yiliga 1000 dan ortiq mijozlarga xizmat ko'rsatamiz. Bizning jamoamiz 
                  barqaror turizm, ekologiya va mijozlar bilan ishlash bo'yicha yuqori malakali 
                  mutaxassislardan iborat.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="https://images.pexels.com/photos/1595385/pexels-photo-1595385.jpeg"
                  alt="Green Stay jamoasi"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sponsorship */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Homiylik va Hamkorlik</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Bizning ekologik turizm loyihalarimizda hamkor bo'ling va O'zbekistonda 
              barqaror rivojlanish sohasida o'z hissangizni qo'shing.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold">Homiylik Afzalliklari</h3>
              <ul className="space-y-3">
                {sponsorshipBenefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center mt-0.5">
                      <Leaf className="w-3 h-3 text-primary" />
                    </div>
                    <span className="text-muted-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Card className="p-8">
              <CardContent className="space-y-6 p-0">
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold">Hamkor Bo'ling</h3>
                  <p className="text-muted-foreground">
                    Bizning ekologik turizm sohasidagi tajribamiz va keng mijoz bazamizdan 
                    foydalanib, o'z brendingizni rivojlantiring va ijtimoiy mas'uliyat 
                    maqsadlaringizni amalga oshiring.
                  </p>
                </div>
                
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="font-semibold">Aloqa uchun:</div>
                    <div className="text-muted-foreground">partnerships@greenstay.uz</div>
                    <div className="text-muted-foreground">+998 71 123 45 67</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}