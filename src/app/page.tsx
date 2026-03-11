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
      <section className="relative pt-16 pb-24 lg:pt-32 lg:pb-40 overflow-hidden">
        {/* Luxury subtle glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] bg-primary/5 blur-[160px] rounded-full -z-10 opacity-50"></div>
        
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-12 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary/5 border border-primary/10 text-primary text-xs font-bold uppercase tracking-[0.2em]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Premium Energy Concierge
            </div>
            
            <h1 className="text-6xl lg:text-8xl font-headline font-extrabold leading-[0.9] tracking-tighter text-foreground">
              Elevated <span className="gradient-text italic">Energy.</span>
            </h1>
            
            <p className="text-xl text-muted-foreground leading-relaxed max-w-lg font-medium">
              FlameLink redefines LPG management for the modern home. Experience seamless pricing, autonomous delivery tracking, and elite service.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white h-16 px-12 rounded-[20px] text-lg font-bold shadow-2xl shadow-primary/30 transition-all hover:-translate-y-1">
                <Link href="/book" className="flex items-center gap-2">
                  Secure Refill <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-border hover:bg-secondary h-16 px-12 rounded-[20px] text-lg font-bold">
                <Link href="/locator">Explore Networks</Link>
              </Button>
            </div>

            <div className="flex items-center gap-8 pt-8 border-t border-border">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-muted overflow-hidden shadow-sm">
                    <Image src={`https://picsum.photos/seed/user-${i}/48/48`} alt="User" width={48} height={48} />
                  </div>
                ))}
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-1 text-orange-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                  <span className="text-foreground font-bold ml-2">4.9/5</span>
                </div>
                <p className="text-muted-foreground text-sm font-medium">Curated for 2M+ households</p>
              </div>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute -inset-10 bg-gradient-to-br from-primary/10 to-transparent blur-3xl rounded-[60px] opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
            <div className="relative aspect-[4/5] rounded-[48px] overflow-hidden border border-white shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] bg-white">
              <Image 
                src="https://picsum.photos/seed/luxury-kitchen/1200/1500" 
                alt="Luxury Modern Kitchen" 
                fill
                className="object-cover hover:scale-105 transition-transform duration-1000"
                priority
              />
              <div className="absolute bottom-10 left-10 right-10 p-8 glass-panel rounded-[32px] flex items-center justify-between">
                <div className="space-y-2">
                  <p className="text-xs font-bold text-primary uppercase tracking-[0.2em]">Live Priority</p>
                  <p className="text-foreground font-extrabold text-lg">Mumbai Hub Active</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">Est. Response</p>
                  <p className="text-foreground font-extrabold text-2xl">28 Min</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* App Features Grid */}
      <section className="py-32 bg-[#FDFDFD]">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
            <h2 className="text-5xl font-bold tracking-tight">Purity in Process</h2>
            <p className="text-lg text-muted-foreground font-medium">Sophisticated infrastructure ensuring your comfort is never interrupted.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Zap, title: "Precision Ordering", desc: "Intelligent systems tailored to your usage patterns for one-touch refills." },
              { icon: ShieldCheck, title: "Signature Safety", desc: "Elite security protocols protecting your home and sensitive data." },
              { icon: Clock, title: "Timed Concierge", desc: "Select delivery windows with absolute accuracy. Respect for your schedule." },
              { icon: Smartphone, title: "Luxe Integration", desc: "Full management capabilities through our exclusive AI-driven WhatsApp portal." }
            ].map((feature, i) => (
              <div key={i} className="luxury-card p-10 group cursor-default">
                <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center mb-8 border border-primary/10 group-hover:bg-primary transition-all duration-500">
                  <feature.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed font-medium">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* High-End App CTA */}
      <section className="py-32">
        <div className="container mx-auto px-4">
          <div className="relative rounded-[60px] bg-foreground p-16 lg:p-24 overflow-hidden flex flex-col lg:flex-row items-center gap-16">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/20 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
            
            <div className="relative z-10 flex-1 space-y-10 text-center lg:text-left">
              <h2 className="text-5xl lg:text-7xl font-extrabold text-white tracking-tighter leading-tight">
                The Mobile <br /> Masterpiece.
              </h2>
              <p className="text-white/70 text-xl max-w-md font-medium">
                Access the world's most intuitive energy dashboard. Track, manage, and secure your household with grace.
              </p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-6 pt-4">
                <Button size="lg" className="bg-white text-black hover:bg-white/90 h-16 px-10 rounded-2xl font-extrabold text-lg shadow-xl shadow-black/20">
                  App Store
                </Button>
                <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 h-16 px-10 rounded-2xl font-extrabold text-lg">
                  Play Store
                </Button>
              </div>
            </div>

            <div className="relative z-10 w-full lg:w-[450px] aspect-[4/5] bg-white/[0.03] rounded-[48px] border border-white/10 backdrop-blur-3xl flex items-center justify-center shadow-2xl">
              <div className="p-12 text-center space-y-6">
                <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto ring-1 ring-primary/30">
                  <Smartphone className="w-10 h-10 text-primary" />
                </div>
                <p className="font-bold text-white text-2xl">Interface Preview</p>
                <p className="text-white/50 text-base leading-relaxed">Experience our award-winning <br /> live-tracking interface.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}