import Link from 'next/link';
import { Leaf, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-muted/50 mt-16">
      <div className="container px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Leaf className="h-6 w-6 text-primary" />
              <span className="font-bold text-lg">Green Stay</span>
            </div>
            <p className="text-sm text-muted-foreground">
              O'zbekistonda ekologik turizm va barqaror dam olish uchun eng yaxshi tanlov.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold">Sahifalar</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="text-muted-foreground hover:text-primary">Biz haqimizda</Link></li>
              <li><Link href="/rentals" className="text-muted-foreground hover:text-primary">Ijaralar</Link></li>
              <li><Link href="/packages" className="text-muted-foreground hover:text-primary">Paketlar</Link></li>
              <li><Link href="/experiences" className="text-muted-foreground hover:text-primary">Tajriba</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold">Yordam</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/tips" className="text-muted-foreground hover:text-primary">Maslahatlar</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-primary">Aloqa</Link></li>
              <li><Link href="/privacy" className="text-muted-foreground hover:text-primary">Maxfiylik</Link></li>
              <li><Link href="/terms" className="text-muted-foreground hover:text-primary">Shartlar</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold">Aloqa</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>info@greenstay.uz</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>+998 71 123 45 67</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>Toshkent, O'zbekiston</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-muted-foreground">
              © 2024 Green Stay. Barcha huquqlar himoyalangan.
            </p>
            <div className="flex space-x-4 text-sm">
              <Link href="/privacy" className="text-muted-foreground hover:text-primary">
                Maxfiylik siyosati
              </Link>
              <Link href="/terms" className="text-muted-foreground hover:text-primary">
                Foydalanish shartlari
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}