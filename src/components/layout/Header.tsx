"use client"

import Link from 'next/link';
import { Flame, MapPin, Package, User, BarChart3, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Services', href: '/lpg-services', icon: Package },
    { name: 'Prices', href: '/prices', icon: BarChart3 },
    { name: 'Locator', href: '/locator', icon: MapPin },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-white/70 backdrop-blur-xl">
      <div className="container mx-auto px-4 h-24 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-4 group">
          <div className="bg-primary p-3 rounded-[18px] group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-xl shadow-primary/30">
            <Flame className="w-7 h-7 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-headline font-extrabold text-3xl tracking-tighter text-foreground leading-none">FlameLink</span>
            <span className="text-[10px] text-primary uppercase tracking-[0.4em] font-black mt-1">Luxe Energy</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-12">
          <div className="flex items-center gap-10">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                className="text-sm font-bold text-muted-foreground hover:text-foreground transition-all flex items-center gap-2 relative group"
              >
                {link.name}
                <span className="absolute -bottom-2 left-0 w-0 h-1 bg-primary transition-all group-hover:w-full rounded-full" />
              </Link>
            ))}
          </div>
          
          <div className="h-8 w-px bg-border mx-2" />
          
          <div className="flex items-center gap-8">
            <Link href="/account" className="relative text-muted-foreground hover:text-foreground transition-colors group">
              <User className="w-6 h-6 group-hover:scale-110 transition-transform" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-primary rounded-full border-2 border-white" />
            </Link>
            <Button asChild className="bg-primary hover:bg-primary/90 text-white rounded-[16px] h-14 px-10 font-bold shadow-xl shadow-primary/20 transition-all active:scale-95">
              <Link href="/book">Book Refill</Link>
            </Button>
          </div>
        </nav>

        {/* Mobile Nav */}
        <div className="md:hidden flex items-center gap-5">
          <Link href="/account" className="text-muted-foreground p-2">
            <User className="w-7 h-7" />
          </Link>
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-2xl bg-muted">
                <Menu className="w-7 h-7" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-white border-border p-10">
              <div className="flex flex-col gap-10 mt-16">
                {navLinks.map((link) => (
                  <Link 
                    key={link.name} 
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-3xl font-extrabold text-foreground flex items-center gap-5 group"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center group-hover:bg-primary transition-all">
                      <link.icon className="w-6 h-6 text-primary group-hover:text-white" />
                    </div>
                    {link.name}
                  </Link>
                ))}
                <div className="h-px bg-border my-6" />
                <Button asChild className="bg-primary hover:bg-primary/90 w-full h-16 rounded-[20px] text-xl font-bold">
                  <Link href="/book" onClick={() => setIsOpen(false)}>Book Securely</Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}