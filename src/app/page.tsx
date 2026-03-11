import { Button } from "@/components/ui/button";
import { PriceTicker } from "@/components/home/PriceTicker";
import { ArrowRight, Flame, MapPin, Phone, ShieldCheck, Smartphone, Zap, Clock, Star, Layers } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col w-full overflow-hidden">
      <PriceTicker />

      {/* Hero Section */}
      <section className="relative pt-12 pb-24 lg:pt-24 lg:pb-36 overflow-visible">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] bg-primary/5 blur-[150px] rounded-full -z-10 opacity-40"></div>
        
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-10 max-w-2xl relative z-10">
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Official Indane Booking Portal
            </div>
            
            <h1 className="text-6xl lg:text-8xl font-headline font-extrabold leading-tight tracking-tighter text-foreground">
              Easy Gas <br />
              <span className="text-primary italic">Booking.</span>
            </h1>
            
            <p className="text-xl text-muted-foreground leading-relaxed max-w-lg font-medium">
              Get your Indane gas cylinder delivered to your doorstep. Fast, safe, and reliable service from IndianOil.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white h-16 px-10 rounded-2xl text-lg font-bold shadow-xl shadow-primary/20 transition-all hover:-translate-y-1">
                <Link href="/book" className="flex items-center gap-2">
                  Book A Cylinder <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-border hover:bg-muted h-16 px-10 rounded-2xl text-lg font-bold bg-white transition-all hover:-translate-y-1">
                <Link href="/locator">Find Nearest Agency</Link>
              </Button>
            </div>

            <div className="flex items-center gap-8 pt-8 border-t border-border/50">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-muted overflow-hidden shadow-md">
                    <Image src={`https://picsum.photos/seed/user-happy-${i}/48/48`} alt="Happy Customer" width={48} height={48} />
                  </div>
                ))}
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-1 text-primary">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                  <span className="text-foreground font-bold ml-2">4.9/5</span>
                </div>
                <p className="text-muted-foreground text-xs font-medium">Trusted by millions of Indian homes</p>
              </div>
            </div>
          </div>

          <div className="relative group perspective-1000">
            <div className="relative aspect-square rounded-[48px] overflow-hidden border-8 border-white shadow-2xl bg-white transform-gpu group-hover:rotate-y-6 transition-all duration-700 ease-out preserve-3d">
              <Image 
                src="https://picsum.photos/seed/indian-kitchen/1000/1000" 
                alt="Indane Gas in Home" 
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                priority
                data-ai-hint="kitchen gas"
              />
              
              <div className="absolute bottom-8 left-8 right-8 p-6 bg-white/90 backdrop-blur-md rounded-3xl flex items-center justify-between border border-white shadow-xl">
                <div>
                  <p className="text-[10px] font-bold text-primary uppercase tracking-wider">Quick Status</p>
                  <p className="text-foreground font-bold text-lg">Mumbai Central</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-muted-foreground font-bold uppercase">Delivery Time</p>
                  <p className="text-primary font-bold text-2xl font-code">24<span className="text-sm">hrs</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Simple Benefits Grid */}
      <section className="py-24 bg-[#FBFBFB] relative overflow-hidden">
        <div className="container mx-auto px-4 relative">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="text-4xl font-bold tracking-tight">Why Choose IndianOil?</h2>
            <p className="text-lg text-muted-foreground">We provide safe and reliable energy for every Indian household.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Zap, title: "Fast Delivery", desc: "Quick delivery within 24-48 hours of booking your cylinder." },
              { icon: ShieldCheck, title: "Safety First", desc: "Our cylinders undergo strict safety checks for your family's peace of mind." },
              { icon: Clock, title: "Book Anytime", desc: "Book your gas 24/7 through our website, app, or SMS." },
              { icon: Smartphone, title: "Easy Updates", desc: "Track your booking and get SMS alerts on every step." }
            ].map((feature, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl border border-border hover:border-primary/30 hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center mb-6 border border-primary/10">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="relative rounded-[56px] bg-foreground p-12 lg:p-24 overflow-hidden flex flex-col lg:flex-row items-center gap-16 group">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
            
            <div className="relative z-10 flex-1 space-y-8 text-center lg:text-left">
              <h2 className="text-4xl lg:text-6xl font-bold text-white tracking-tight leading-tight">
                Ready to Book <br />
                Your Next Refill?
              </h2>
              <p className="text-white/60 text-lg max-w-md font-medium">
                Join millions of happy families. Book now and get it delivered fast.
              </p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-6 pt-4">
                <Button size="lg" className="bg-white text-black hover:bg-white/90 h-14 px-8 rounded-xl font-bold text-base shadow-lg transition-transform hover:-translate-y-1">
                  Book via WhatsApp
                </Button>
                <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 h-14 px-8 rounded-xl font-bold text-base transition-transform hover:-translate-y-1">
                  Download Mobile App
                </Button>
              </div>
            </div>

            <div className="relative z-10 w-full lg:w-[400px] aspect-square bg-white/5 rounded-[40px] border border-white/10 backdrop-blur-xl flex items-center justify-center shadow-2xl">
              <div className="p-12 text-center space-y-6">
                <div className="w-24 h-24 bg-primary/20 rounded-3xl flex items-center justify-center mx-auto ring-1 ring-primary/30">
                  <Smartphone className="w-10 h-10 text-primary" />
                </div>
                <div className="space-y-2">
                  <p className="font-bold text-white text-2xl">Indane App</p>
                  <p className="text-white/40 text-sm leading-relaxed">Everything you need in <br /> the palm of your hand.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
