import Link from 'next/link';
import { Flame, Twitter, Facebook, Instagram, Phone, Mail, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-foreground text-white/80 py-24">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-20">
          <div className="space-y-8">
            <Link href="/" className="flex items-center gap-3">
              <div className="bg-primary p-2 rounded-xl">
                <Flame className="w-6 h-6 text-white" />
              </div>
              <span className="font-headline font-extrabold text-2xl text-white tracking-tighter">FlameLink</span>
            </Link>
            <p className="text-lg leading-relaxed text-white/60 font-medium">
              The premier destination for elite household energy management and refined LPG experiences.
            </p>
            <div className="flex gap-6">
              <Twitter className="w-6 h-6 text-white/40 hover:text-primary transition-colors cursor-pointer" />
              <Facebook className="w-6 h-6 text-white/40 hover:text-primary transition-colors cursor-pointer" />
              <Instagram className="w-6 h-6 text-white/40 hover:text-primary transition-colors cursor-pointer" />
            </div>
          </div>

          <div>
            <h4 className="font-black text-white uppercase tracking-[0.3em] text-xs mb-8">Navigation</h4>
            <ul className="space-y-4 text-base font-bold text-white/50">
              <li><Link href="/lpg-services" className="hover:text-white transition-colors">Elite Services</Link></li>
              <li><Link href="/prices" className="hover:text-white transition-colors">Market Index</Link></li>
              <li><Link href="/locator" className="hover:text-white transition-colors">Global Locator</Link></li>
              <li><Link href="/book" className="hover:text-white transition-colors">Reserve Refill</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black text-white uppercase tracking-[0.3em] text-xs mb-8">Resources</h4>
            <ul className="space-y-4 text-base font-bold text-white/50">
              <li><Link href="#" className="hover:text-white transition-colors">Concierge Desk</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Safety Protocols</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Legacy Charter</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Privacy Directive</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black text-white uppercase tracking-[0.3em] text-xs mb-8">Establishment</h4>
            <ul className="space-y-5 text-base font-bold text-white/50">
              <li className="flex items-center gap-4"><Phone className="w-5 h-5 text-primary" /> 1800-233-3555</li>
              <li className="flex items-center gap-4"><Mail className="w-5 h-5 text-primary" /> concierge@flamelink.in</li>
              <li className="flex items-center gap-4"><MapPin className="w-5 h-5 text-primary" /> Mumbai HQ, India</li>
            </ul>
          </div>
        </div>
        <div className="mt-24 pt-10 border-t border-white/5 text-center text-sm text-white/30 font-bold uppercase tracking-[0.4em]">
          © {new Date().getFullYear()} FlameLink International. Sovereign Excellence.
        </div>
      </div>
    </footer>
  );
}