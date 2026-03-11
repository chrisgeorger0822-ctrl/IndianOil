import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Shield, CreditCard, MapPin, Smartphone, HelpCircle, Truck, FileCheck, Users } from 'lucide-react';
import Link from 'next/link';

const SERVICES = [
  { icon: Truck, title: "Book Cylinder", desc: "Quickly book your gas cylinder online in just a few clicks.", href: "/book" },
  { icon: Smartphone, title: "Price Updates", desc: "Get alerts on your phone whenever gas prices change.", href: "/prices" },
  { icon: MapPin, title: "Find Agency", desc: "Find the nearest Indane gas agency and check their stock.", href: "/locator" },
  { icon: FileCheck, title: "New Connection", desc: "Apply for a new Indane gas connection from your home.", href: "#" },
  { icon: Shield, title: "Safety Guide", desc: "Learn how to use gas safely and what to do in emergencies.", href: "#" },
  { icon: CreditCard, title: "Track Subsidy", desc: "Check if your subsidy money has been sent to your bank account.", href: "/account" },
  { icon: Users, title: "Partner with Us", desc: "Learn how to become an authorized IndianOil gas distributor.", href: "#" },
  { icon: HelpCircle, title: "Help & Complaints", desc: "Got a problem? We're here to help. Raise a complaint easily.", href: "#" },
];

export default function ServicesHub() {
  return (
    <div className="container mx-auto px-4 py-16 space-y-12">
      <div className="max-w-3xl space-y-4">
        <h1 className="text-5xl font-extrabold tracking-tight">Our Services</h1>
        <p className="text-xl text-muted-foreground font-medium">
          Everything you need for your Indane gas connection, all in one simple place.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {SERVICES.map((service, idx) => (
          <Link key={idx} href={service.href}>
            <Card className="bg-white border-border hover:border-primary/40 hover:shadow-xl transition-all h-full group rounded-3xl p-2">
              <CardHeader>
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors duration-300">
                  <service.icon className="w-6 h-6 text-primary group-hover:text-white" />
                </div>
                <CardTitle className="text-lg font-bold">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm leading-relaxed font-medium">{service.desc}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Emergency Contact */}
      <div className="p-10 rounded-[40px] bg-red-50 border border-red-100 flex flex-col md:flex-row items-center justify-between gap-8 shadow-sm">
        <div className="space-y-2 text-center md:text-left">
          <h2 className="text-2xl font-extrabold text-red-900">Gas Leakage Helpline</h2>
          <p className="text-red-700 font-medium">Call immediately if you smell gas. Available 24 hours a day.</p>
        </div>
        <div className="px-10 py-4 bg-red-600 rounded-2xl text-4xl font-black text-white shadow-xl shadow-red-200">
          1906
        </div>
      </div>
    </div>
  );
}
