import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, CreditCard, MapPin, Smartphone, HelpCircle, Truck, FileCheck, Users } from 'lucide-react';
import Link from 'next/link';

const SERVICES = [
  { icon: Truck, title: "Book Cylinder", desc: "Instantly book Indane, HP, or Bharat Gas cylinders online with live status.", href: "/book" },
  { icon: Smartphone, title: "Price Alerts", desc: "Get SMS/WhatsApp notifications when LPG prices change in your city.", href: "/prices" },
  { icon: MapPin, title: "Locate Dealer", desc: "Find the nearest LPG distributor and check current stock availability.", href: "/locator" },
  { icon: FileCheck, title: "Apply New Connection", desc: "Submit KYC and get a new domestic LPG connection from the comfort of your home.", href: "#" },
  { icon: Shield, title: "Safety Hub", desc: "Essential safety tips and emergency contact numbers for your household.", href: "#" },
  { icon: CreditCard, title: "Subsidy Tracker", desc: "Monitor your DBTL credits and subsidy status for all past bookings.", href: "/account" },
  { icon: Users, title: "Distributor Application", desc: "Interested in becoming an LPG partner? Apply for a distributorship here.", href: "#" },
  { icon: HelpCircle, title: "Complaint Portal", desc: "Raise issues regarding delivery, leaking cylinders, or overcharging.", href: "#" },
];

export default function ServicesHub() {
  return (
    <div className="container mx-auto px-4 py-16 space-y-16">
      <div className="max-w-3xl space-y-6">
        <h1 className="text-5xl font-bold">LPG Services Hub</h1>
        <p className="text-xl text-steel">
          All your domestic and commercial fuel requirements in one place. Digital-first solutions for modern energy needs.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {SERVICES.map((service, idx) => (
          <Link key={idx} href={service.href}>
            <Card className="bg-card border-white/5 hover:border-primary/50 transition-all h-full group">
              <CardHeader>
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors">
                  <service.icon className="w-6 h-6 text-primary group-hover:text-white" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-steel text-sm leading-relaxed">{service.desc}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Emergency Contact */}
      <div className="p-8 rounded-3xl bg-destructive/10 border border-destructive/20 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-2 text-center md:text-left">
          <h2 className="text-2xl font-bold text-white">Emergency Gas Leakage Helpline</h2>
          <p className="text-steel">Call immediately if you suspect a gas leak. Available 24/7.</p>
        </div>
        <div className="text-4xl font-headline font-bold text-destructive">1906</div>
      </div>
    </div>
  );
}
