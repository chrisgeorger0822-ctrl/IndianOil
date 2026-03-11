"use client"

import Link from 'next/link';
import { Flame, MapPin, Package, User, BarChart3, Menu, BellDot } from 'lucide-react';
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
    <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-background/60 backdrop-blur-xl">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="bg-primary p-2 rounded-2xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-xl shadow-primary/20">
            <Flame className="w-6 h-6 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-headline font-extrabold text-2xl tracking-tighter text-white leading-none">FlameLink</span>
            <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Smart Energy</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10">
          <div className="flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                className="text-sm font-bold text-muted-foreground hover:text-white transition-all flex items-center gap-2 relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
              </Link>
            ))}
          </div>
          
          <div className="h-6 w-px bg-white/10 mx-2" />
          
          <div className="flex items-center gap-6">
            <Link href="/account" className="relative text-muted-foreground hover:text-white transition-colors">
              <User className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full border-2 border-background" />
            </Link>
            <Button asChild className="bg-primary hover:bg-primary/90 text-white rounded-2xl h-11 px-8 font-bold shadow-lg shadow-primary/20 transition-all active:scale-95">
              <Link href="/book">Book Refill</Link>
            </Button>
          </div>
        </nav>

        {/* Mobile Nav */}
        <div className="md:hidden flex items-center gap-4">
          <Link href="/account" className="text-muted-foreground p-2">
            <User className="w-6 h-6" />
          </Link>
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-xl bg-white/5">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-background border-white/5 p-8">
              <div className="flex flex-col gap-8 mt-12">
                {navLinks.map((link) => (
                  <Link 
                    key={link.name} 
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-2xl font-bold text-white flex items-center gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-primary transition-colors">
                      <link.icon className="w-5 h-5 text-primary group-hover:text-white" />
                    </div>
                    {link.name}
                  </Link>
                ))}
                <div className="h-px bg-white/5 my-4" />
                <Button asChild className="bg-primary hover:bg-primary/90 w-full h-14 rounded-2xl text-lg font-bold">
                  <Link href="/book" onClick={() => setIsOpen(false)}>Book Now</Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}