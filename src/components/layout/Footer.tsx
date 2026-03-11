import Link from 'next/link';
import { Flame, Twitter, Facebook, Instagram, Phone, Mail, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-black/20 border-t border-white/5 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <Flame className="w-6 h-6 text-primary" />
              <span className="font-headline font-bold text-xl text-white">FlameLink</span>
            </Link>
            <p className="text-sm text-steel">
              Empowering Indian households with safe, reliable, and modern LPG solutions.
            </p>
            <div className="flex gap-4">
              <Twitter className="w-5 h-5 text-steel hover:text-primary cursor-pointer" />
              <Facebook className="w-5 h-5 text-steel hover:text-primary cursor-pointer" />
              <Instagram className="w-5 h-5 text-steel hover:text-primary cursor-pointer" />
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-steel">
              <li><Link href="/lpg-services" className="hover:text-primary">Our Services</Link></li>
              <li><Link href="/prices" className="hover:text-primary">Check Prices</Link></li>
              <li><Link href="/locator" className="hover:text-primary">Find Distributor</Link></li>
              <li><Link href="/book" className="hover:text-primary">Book Cylinder</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-steel">
              <li><Link href="#" className="hover:text-primary">Help Center</Link></li>
              <li><Link href="#" className="hover:text-primary">Safety Tips</Link></li>
              <li><Link href="#" className="hover:text-primary">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-primary">Privacy Policy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm text-steel">
              <li className="flex items-center gap-2"><Phone className="w-4 h-4" /> 1800-233-3555</li>
              <li className="flex items-center gap-2"><Mail className="w-4 h-4" /> support@flamelink.in</li>
              <li className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Mumbai, Maharashtra, India</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/5 text-center text-xs text-steel">
          © {new Date().getFullYear()} FlameLink. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
