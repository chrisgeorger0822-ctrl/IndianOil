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
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-primary p-1.5 rounded-lg group-hover:scale-110 transition-transform">
            <Flame className="w-6 h-6 text-white" />
          </div>
          <span className="font-headline font-bold text-xl tracking-tighter text-white">FlameLink</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors flex items-center gap-2"
            >
              <link.icon className="w-4 h-4" />
              {link.name}
            </Link>
          ))}
          <Button asChild variant="default" className="bg-primary hover:bg-secondary text-white rounded-lg">
            <Link href="/book">Book Now</Link>
          </Button>
          <Link href="/account" className="text-muted-foreground hover:text-white">
            <User className="w-5 h-5" />
          </Link>
        </nav>

        {/* Mobile Nav */}
        <div className="md:hidden flex items-center gap-4">
          <Link href="/account" className="text-muted-foreground">
            <User className="w-5 h-5" />
          </Link>
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-background border-white/10">
              <div className="flex flex-col gap-6 mt-10">
                {navLinks.map((link) => (
                  <Link 
                    key={link.name} 
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-lg font-medium text-foreground flex items-center gap-3"
                  >
                    <link.icon className="w-5 h-5 text-primary" />
                    {link.name}
                  </Link>
                ))}
                <Button asChild className="bg-primary hover:bg-secondary w-full">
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
