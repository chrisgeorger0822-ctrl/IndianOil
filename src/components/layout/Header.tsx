"use client"

import Link from 'next/link';
import { MapPin, Package, User, BarChart3, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Our Services', href: '/lpg-services', icon: Package },
    { name: 'Gas Prices', href: '/prices', icon: BarChart3 },
    { name: 'Find Agency', href: '/locator', icon: MapPin },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-white/80 backdrop-blur-xl">
      <div className="container mx-auto px-4 h-24 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-4 group">
          <div className="relative w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-primary overflow-hidden">
            {/* IndianOil Logo SVG Representation */}
            <svg viewBox="0 0 100 100" className="w-10 h-10">
              <circle cx="50" cy="50" r="45" fill="#FF6600" />
              <rect x="10" y="42" width="80" height="16" fill="#003399" />
              <text x="50" y="54" fontSize="10" fontWeight="900" textAnchor="middle" fill="white" fontFamily="sans-serif">IndianOil</text>
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="font-headline font-extrabold text-2xl tracking-tighter text-foreground leading-none">IndianOil</span>
            <span className="text-[10px] text-primary uppercase tracking-[0.2em] font-bold mt-1">The Energy Of India</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10">
          <div className="flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                className="text-sm font-bold text-muted-foreground hover:text-primary transition-all flex items-center gap-2 relative group"
              >
                {link.name}
                <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full rounded-full" />
              </Link>
            ))}
          </div>
          
          <div className="h-8 w-px bg-border mx-2" />
          
          <div className="flex items-center gap-6">
            <Link href="/account" className="relative text-muted-foreground hover:text-primary transition-colors group">
              <User className="w-6 h-6 group-hover:scale-110 transition-transform" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full border-2 border-white" />
            </Link>
            <Button asChild className="bg-primary hover:bg-primary/90 text-white rounded-xl h-12 px-8 font-bold shadow-lg shadow-primary/20 transition-all active:scale-95">
              <Link href="/book">Book Now</Link>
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
              <Button variant="ghost" size="icon" className="rounded-xl bg-muted">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-white border-border p-8">
              <div className="flex flex-col gap-8 mt-12">
                {navLinks.map((link) => (
                  <Link 
                    key={link.name} 
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-2xl font-bold text-foreground flex items-center gap-4 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center group-hover:bg-primary transition-all">
                      <link.icon className="w-5 h-5 text-primary group-hover:text-white" />
                    </div>
                    {link.name}
                  </Link>
                ))}
                <div className="h-px bg-border my-4" />
                <Button asChild className="bg-primary hover:bg-primary/90 w-full h-14 rounded-xl text-lg font-bold">
                  <Link href="/book" onClick={() => setIsOpen(false)}>Book Your Cylinder</Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
