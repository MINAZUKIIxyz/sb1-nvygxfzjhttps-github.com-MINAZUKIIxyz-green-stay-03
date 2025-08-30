'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { MapPin, Phone, Mail, Clock, Send, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

const contactSchema = z.object({
  firstName: z.string().min(2, 'Ism kamida 2 ta harfdan iborat bo\'lishi kerak'),
  lastName: z.string().min(2, 'Familiya kamida 2 ta harfdan iborat bo\'lishi kerak'),
  email: z.string().email('Noto\'g\'ri email format'),
  phone: z.string().min(9, 'Telefon raqami noto\'g\'ri'),
  subject: z.string().min(1, 'Mavzuni tanlang'),
  message: z.string().min(10, 'Xabar kamida 10 ta harfdan iborat bo\'lishi kerak'),
  packageId: z.string().optional(),
  preferredContact: z.enum(['email', 'phone', 'whatsapp']),
});

type ContactForm = z.infer<typeof contactSchema>;

const subjects = [
  'Umumiy savol',
  'Ijara haqida',
  'Paket tanlash',
  'Maxsus taklif',
  'Texnik yordam',
  'Hamkorlik taklifи',
  'Shikoyat'
];

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    reset
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      preferredContact: 'email'
    }
  });

  const onSubmit = async (data: ContactForm) => {
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log('Form submitted:', data);
      
      setIsSubmitted(true);
      reset();
      toast.success('Xabaringiz muvaffaqiyatli yuborildi!', {
        description: 'Biz tez orada siz bilan bog\'lanamiz.'
      });
      
      // Reset success state after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000);
    } catch (error) {
      toast.error('Xatolik yuz berdi', {
        description: 'Iltimos qayta urinib ko\'ring yoki telefon orqali bog\'laning.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="py-16 px-4 bg-gradient-to-br from-green-50 to-green-100">
        <div className="container mx-auto max-w-6xl text-center space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold">Biz Bilan Bog'laning</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Savollaringiz bormi yoki maxsus taklifga ehtiyojingiz bormi? Bizning jamoamiz 
            sizga yordam berishga doimo tayyor. Har qanday yo'l bilan biz bilan bog'lanishingiz mumkin.
          </p>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-2 space-y-8">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold">Aloqa Ma'lumotlari</h2>
                <p className="text-muted-foreground">
                  Biz bilan quyidagi yo'llar orqali bog'lanishingiz mumkin. 
                  Har qanday savol yoki taklifingiz uchun biz sizni kutamiz.
                </p>
              </div>

              <div className="space-y-6">
                <Card className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-semibold">Manzil</h3>
                      <p className="text-muted-foreground">
                        Amir Temur ko'chasi 108, Toshkent, O'zbekiston
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-semibold">Telefon</h3>
                      <p className="text-muted-foreground">+998 71 123 45 67</p>
                      <p className="text-muted-foreground">+998 90 123 45 67</p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-semibold">Email</h3>
                      <p className="text-muted-foreground">info@greenstay.uz</p>
                      <p className="text-muted-foreground">support@greenstay.uz</p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <Clock className="w-6 h-6 text-primary" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-semibold">Ish Vaqti</h3>
                      <p className="text-muted-foreground">Dushanba - Juma: 9:00 - 18:00</p>
                      <p className="text-muted-foreground">Shanba: 10:00 - 16:00</p>
                      <p className="text-muted-foreground">Yakshanba: Dam olish</p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Xabar Yuborish</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">Ism *</Label>
                        <Input
                          id="firstName"
                          {...register('firstName')}
                          placeholder="Ismingizni kiriting"
                        />
                        {errors.firstName && (
                          <p className="text-sm text-destructive">{errors.firstName.message}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Familiya *</Label>
                        <Input
                          id="lastName"
                          {...register('lastName')}
                          placeholder="Familiyangizni kiriting"
                        />
                        {errors.lastName && (
                          <p className="text-sm text-destructive">{errors.lastName.message}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          {...register('email')}
                          placeholder="email@example.com"
                        />
                        {errors.email && (
                          <p className="text-sm text-destructive">{errors.email.message}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Telefon *</Label>
                        <Input
                          id="phone"
                          {...register('phone')}
                          placeholder="+998 90 123 45 67"
                        />
                        {errors.phone && (
                          <p className="text-sm text-destructive">{errors.phone.message}</p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject">Mavzu *</Label>
                      <Select onValueChange={(value) => setValue('subject', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Xabar mavzusini tanlang" />
                        </SelectTrigger>
                        <SelectContent>
                          {subjects.map((subject) => (
                            <SelectItem key={subject} value={subject}>
                              {subject}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.subject && (
                        <p className="text-sm text-destructive">{errors.subject.message}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Xabar *</Label>
                      <Textarea
                        id="message"
                        {...register('message')}
                        placeholder="Xabaringizni yozing..."
                        className="min-h-[120px]"
                      />
                      {errors.message && (
                        <p className="text-sm text-destructive">{errors.message.message}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label>Afzal ko'rilgan aloqa usuli</Label>
                      <div className="flex gap-4">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            {...register('preferredContact')}
                            value="email"
                            className="text-primary"
                          />
                          <span className="text-sm">Email</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            {...register('preferredContact')}
                            value="phone"
                            className="text-primary"
                          />
                          <span className="text-sm">Telefon</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            {...register('preferredContact')}
                            value="whatsapp"
                            className="text-primary"
                          />
                          <span className="text-sm">WhatsApp</span>
                        </label>
                      </div>
                    </div>

                    <Button
                      type="submit"
                      className="w-full"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                          Yuborilmoqda...
                        </>
                      ) : isSubmitted ? (
                        <>
                          <Check className="w-4 h-4 mr-2" />
                          Yuborildi
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 mr-2" />
                          Xabar Yuborish
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <div className="space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold">Tez-tez So'raladigan Savollar</h2>
              <p className="text-xl text-muted-foreground">
                Eng ko'p beriladigan savollarga javoblar
              </p>
            </div>

            <div className="grid gap-6">
              {[
                {
                  q: "Qanday qilib band qilish mumkin?",
                  a: "Bandlash uchun bizga telefon qiling, email yuboring yoki ushbu formani to'ldiring. Biz 24 soat ichida siz bilan bog'lanamiz."
                },
                {
                  q: "To'lov usullari qanday?",
                  a: "Biz naqd pul, bank o'tkazmasi va onlayn to'lovni qabul qilamiz. Oldindan to'lov talab qilinmaydi."
                },
                {
                  q: "Bekor qilish shartlari qanday?",
                  a: "24 soat oldin bekor qilish bepul. Keyinroq bekor qilish uchun to'lov miqdorining 50% undirilib qolinadi."
                },
                {
                  q: "Maxsus ehtiyojlar uchun qanday imkoniyatlar bor?",
                  a: "Biz nogironlar uchun maxsus sharoitlarni ta'minlaymiz. Oldindan xabar bering, biz eng yaxshi yechimni topamiz."
                }
              ].map((faq, index) => (
                <Card key={index} className="p-6">
                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold">{faq.q}</h3>
                    <p className="text-muted-foreground">{faq.a}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}