import { Button } from "@/components/ui/button";
import { PriceTicker } from "@/components/home/PriceTicker";
import { ArrowRight, Flame, MapPin, Phone, ShieldCheck, Smartphone, Zap, Clock, Star } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <PriceTicker />

      {/* Hero Section */}
      <section className="relative pt-12 pb-24 lg:pt-24 lg:pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-primary/10 blur-[120px] rounded-full -z-10 opacity-30"></div>
        
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-primary text-xs font-bold uppercase tracking-widest">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Next-Gen Energy Management
            </div>
            
            <h1 className="text-6xl lg:text-8xl font-headline font-extrabold leading-[0.9] tracking-tighter">
              Energy <span className="text-primary italic">Simplified.</span>
            </h1>
            
            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
              FlameLink is India's most advanced LPG ecosystem. Real-time pricing, autonomous tracking, and secure 1-click bookings for over 50M+ households.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white h-14 px-10 rounded-2xl text-base font-bold shadow-2xl shadow-primary/20 transition-all hover:scale-105">
                <Link href="/book" className="flex items-center gap-2">
                  Book Refill <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-white/10 hover:bg-white/5 h-14 px-10 rounded-2xl text-base font-bold">
                <Link href="/locator">Find Distributor</Link>
              </Button>
            </div>

            <div className="flex items-center gap-6 pt-4 border-t border-white/5">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-background bg-card overflow-hidden">
                    <Image src={`https://picsum.photos/seed/user-${i}/40/40`} alt="User" width={40} height={40} />
                  </div>
                ))}
              </div>
              <div className="text-sm">
                <div className="flex items-center gap-1 text-amber-400">
                  <Star className="w-3 h-3 fill-current" />
                  <Star className="w-3 h-3 fill-current" />
                  <Star className="w-3 h-3 fill-current" />
                  <Star className="w-3 h-3 fill-current" />
                  <Star className="w-3 h-3 fill-current" />
                  <span className="text-white font-bold ml-1">4.9/5</span>
                </div>
                <p className="text-muted-foreground">Trusted by 2M+ active users</p>
              </div>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 to-transparent blur-2xl rounded-[40px] opacity-50 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative aspect-[4/3] rounded-[32px] overflow-hidden border border-white/10 bg-card shadow-2xl ring-1 ring-white/10">
              <Image 
                src="https://picsum.photos/seed/flame-energy/1200/900" 
                alt="LPG Modern Kitchen" 
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
                priority
              />
              <div className="absolute bottom-6 left-6 right-6 p-6 glass-panel rounded-2xl flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-xs font-bold text-primary uppercase tracking-widest">Live Status</p>
                  <p className="text-white font-bold">Mumbai Delivery Hub Active</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground font-medium uppercase">Avg Delivery</p>
                  <p className="text-white font-bold text-xl">42 Mins</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* App Features Grid */}
      <section className="py-24 bg-white/[0.02]">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="text-4xl font-bold tracking-tighter">Engineered for Efficiency</h2>
            <p className="text-muted-foreground">Built on top-tier infrastructure to ensure your kitchen never goes cold.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Zap, title: "1-Click Refill", desc: "Our proprietary smart-order system remembers your preferences for instant checkout." },
              { icon: ShieldCheck, title: "Vault-Grade Security", desc: "Enterprise-level encryption for all KYC data and financial transactions." },
              { icon: Clock, title: "Precise Windows", desc: "Choose delivery slots with 15-minute accuracy. No more waiting all day." },
              { icon: Smartphone, title: "WhatsApp Integration", desc: "Book, track, and pay directly through our verified AI WhatsApp assistant." }
            ].map((feature, i) => (
              <div key={i} className="p-8 rounded-[24px] bg-card/40 border border-white/5 hover:border-primary/20 transition-all hover:-translate-y-1">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 border border-white/5">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download App CTA */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="relative rounded-[40px] bg-primary p-12 lg:p-20 overflow-hidden flex flex-col lg:flex-row items-center gap-12">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
            
            <div className="relative z-10 flex-1 space-y-8 text-center lg:text-left">
              <h2 className="text-5xl lg:text-6xl font-extrabold text-white tracking-tighter leading-none">
                Get the FlameLink <br /> experience mobile.
              </h2>
              <p className="text-white/80 text-lg max-w-md">
                Manage multiple connections, track live deliveries on a map, and access exclusive loyalty rewards.
              </p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                <Button size="lg" className="bg-white text-black hover:bg-white/90 h-14 px-8 rounded-2xl font-bold">
                  App Store
                </Button>
                <Button size="lg" className="bg-black text-white hover:bg-black/80 h-14 px-8 rounded-2xl font-bold">
                  Play Store
                </Button>
              </div>
            </div>

            <div className="relative z-10 w-full lg:w-[400px] aspect-[4/5] bg-black/20 rounded-[32px] border border-white/10 backdrop-blur-md flex items-center justify-center">
              <div className="p-8 text-center space-y-4">
                <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto">
                  <Smartphone className="w-8 h-8 text-white" />
                </div>
                <p className="font-bold text-white">App Preview</p>
                <p className="text-white/60 text-sm">Interactive dashboard tracking will appear here in the app.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}