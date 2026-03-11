import Link from 'next/link';
import { Flame, Twitter, Facebook, Instagram, Phone, Mail, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-foreground text-white/80 py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16">
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-3">
              <div className="bg-white p-2 rounded-xl">
                <svg viewBox="0 0 100 100" className="w-8 h-8">
                  <circle cx="50" cy="50" r="45" fill="#FF6600" />
                  <rect x="10" y="42" width="80" height="16" fill="#003399" />
                  <text x="50" y="54" fontSize="10" fontWeight="900" textAnchor="middle" fill="white" fontFamily="sans-serif">IndianOil</text>
                </svg>
              </div>
              <span className="font-headline font-extrabold text-2xl text-white tracking-tighter">IndianOil</span>
            </Link>
            <p className="text-lg leading-relaxed text-white/60 font-medium italic">
              "The Energy Of India"
            </p>
            <p className="text-sm text-white/40 leading-relaxed font-medium">
              Providing clean energy to millions of homes across the nation with trust and safety.
            </p>
            <div className="flex gap-4 pt-2">
              <Twitter className="w-5 h-5 text-white/40 hover:text-primary transition-colors cursor-pointer" />
              <Facebook className="w-5 h-5 text-white/40 hover:text-primary transition-colors cursor-pointer" />
              <Instagram className="w-5 h-5 text-white/40 hover:text-primary transition-colors cursor-pointer" />
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white uppercase tracking-wider text-xs mb-8">Quick Links</h4>
            <ul className="space-y-4 text-sm font-bold text-white/50">
              <li><Link href="/lpg-services" className="hover:text-white transition-colors">Our Services</Link></li>
              <li><Link href="/prices" className="hover:text-white transition-colors">Gas Prices</Link></li>
              <li><Link href="/locator" className="hover:text-white transition-colors">Find An Agency</Link></li>
              <li><Link href="/book" className="hover:text-white transition-colors">Book Now</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white uppercase tracking-wider text-xs mb-8">Support</h4>
            <ul className="space-y-4 text-sm font-bold text-white/50">
              <li><Link href="#" className="hover:text-white transition-colors">Customer Care</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Safety Tips</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Our Policies</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white uppercase tracking-wider text-xs mb-8">Contact Us</h4>
            <ul className="space-y-5 text-sm font-bold text-white/50">
              <li className="flex items-center gap-3"><Phone className="w-5 h-5 text-primary" /> 1800-233-3555</li>
              <li className="flex items-center gap-3"><Mail className="w-5 h-5 text-primary" /> help@indianoil.in</li>
              <li className="flex items-center gap-3"><MapPin className="w-5 h-5 text-primary" /> New Delhi, India</li>
            </ul>
          </div>
        </div>
        <div className="mt-20 pt-8 border-t border-white/5 text-center text-[10px] text-white/30 font-bold uppercase tracking-[0.3em]">
          © {new Date().getFullYear()} Indian Oil Corporation Ltd. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
