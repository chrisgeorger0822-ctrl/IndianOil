import { Button } from "@/components/ui/button";
import { PriceTicker } from "@/components/home/PriceTicker";
import { ArrowRight, Flame, MapPin, Phone, ShieldCheck } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* Real-time Price Ticker */}
      <PriceTicker />

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 flex items-center overflow-hidden">
        <div className="container mx-auto px-4 z-10 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Digital-First LPG Experience
            </div>
            <h1 className="text-5xl lg:text-7xl font-headline font-bold leading-tight">
              Fueling India's <span className="text-primary">Modern</span> Kitchens
            </h1>
            <p className="text-xl text-steel leading-relaxed">
              Experience seamless LPG services with real-time price tracking, instant bookings, and smart tracking. Reliable energy delivered to your doorstep.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-secondary text-white h-14 px-8 rounded-lg shadow-lg shadow-primary/20">
                <Link href="/book" className="flex items-center gap-2 text-lg">
                  Book Your Cylinder <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-white/10 hover:bg-white/5 text-white h-14 px-8 rounded-lg">
                <Link href="/locator" className="flex items-center gap-2 text-lg">
                  Find Near Me
                </Link>
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-10 bg-primary/20 blur-[100px] rounded-full opacity-50"></div>
            <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-card shadow-2xl">
              <Image 
                src="https://picsum.photos/seed/flame-energy/800/600" 
                alt="LPG Modern Kitchen" 
                width={800} 
                height={600}
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats/Features */}
      <section className="py-20 bg-white/5">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: ShieldCheck, title: "Secure Payments", desc: "Powered by Razorpay for hassle-free UPI and card transactions." },
              { icon: Phone, title: "OTP Based Auth", desc: "Simple phone number login. No more forgotten passwords." },
              { icon: MapPin, title: "Live Tracking", desc: "Track your delivery agent in real-time from our dashboard." }
            ].map((feature, i) => (
              <div key={i} className="p-8 rounded-xl bg-card border border-white/5 hover:border-primary/30 transition-all group">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                  <feature.icon className="w-6 h-6 text-primary group-hover:text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-steel">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="relative rounded-3xl bg-gradient-to-br from-primary to-secondary p-12 overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
            <div className="relative z-10 max-w-3xl space-y-6">
              <h2 className="text-4xl font-bold text-white">Ready to switch to FlameLink?</h2>
              <p className="text-white/80 text-lg">
                Join over 5 million households experiencing the future of domestic fuel management.
              </p>
              <div className="flex gap-4">
                <Button asChild size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
                  <Link href="/book">Get Started</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  <Link href="/lpg-services">Explore Services</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
