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
      <section className="relative pt-16 pb-32 lg:pt-36 lg:pb-48 overflow-visible">
        {/* Luxury subtle glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1000px] bg-primary/10 blur-[200px] rounded-full -z-10 opacity-30"></div>
        
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-14 max-w-2xl relative z-10" style={{ transform: 'translateZ(50px)' }}>
            <div className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-primary/5 border border-primary/10 text-primary text-xs font-black uppercase tracking-[0.3em] shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Next-Gen Energy Protocol
            </div>
            
            <h1 className="text-7xl lg:text-[110px] font-headline font-extrabold leading-[0.85] tracking-tighter text-foreground drop-shadow-sm">
              Spatial <br />
              <span className="text-primary italic relative">
                Refills.
                <div className="absolute -bottom-4 left-0 w-1/2 h-4 bg-primary/10 -skew-x-12 -z-10"></div>
              </span>
            </h1>
            
            <p className="text-2xl text-muted-foreground leading-relaxed max-w-lg font-medium">
              FlameLink introduces a three-dimensional approach to LPG logistics. Precision tracking meets effortless orchestration.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6">
              <Button asChild size="lg" className="three-d-btn bg-primary hover:bg-primary/90 text-white h-20 px-14 rounded-[24px] text-xl font-black shadow-2xl shadow-primary/30">
                <Link href="/book" className="flex items-center gap-3">
                  Initiate Refill <ArrowRight className="w-6 h-6" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="three-d-btn border-border hover:bg-secondary h-20 px-14 rounded-[24px] text-xl font-black bg-white">
                <Link href="/locator">Network Node</Link>
              </Button>
            </div>

            <div className="flex items-center gap-10 pt-12 border-t border-border/50">
              <div className="flex -space-x-5">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-14 h-14 rounded-full border-[6px] border-white bg-muted overflow-hidden shadow-xl rotate-3 hover:rotate-0 transition-transform">
                    <Image src={`https://picsum.photos/seed/user-3d-${i}/56/56`} alt="User" width={56} height={56} />
                  </div>
                ))}
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-primary">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                  <span className="text-foreground font-black ml-3 text-lg">4.9/5</span>
                </div>
                <p className="text-muted-foreground text-sm font-bold tracking-tight">Verified by 2.4M Prime Households</p>
              </div>
            </div>
          </div>

          <div className="relative group perspective-1000">
            <div className="absolute -inset-20 bg-gradient-to-br from-primary/20 to-transparent blur-[120px] rounded-[100px] opacity-0 group-hover:opacity-100 transition-all duration-1000"></div>
            
            <div className="relative aspect-[4/5] rounded-[64px] overflow-hidden border-8 border-white shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] bg-white transform-gpu group-hover:rotate-y-12 group-hover:rotate-x-6 transition-all duration-700 ease-out animate-float preserve-3d">
              <Image 
                src="https://picsum.photos/seed/modern-3d-kitchen/1200/1500" 
                alt="Luxury Modern Kitchen" 
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-1000"
                priority
              />
              
              {/* Spatial Overlay UI */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
              
              <div className="absolute bottom-12 left-10 right-10 p-10 glass-panel rounded-[40px] flex items-center justify-between transform translate-z-20 shadow-3xl">
                <div className="space-y-3">
                  <p className="text-xs font-black text-primary uppercase tracking-[0.3em]">Live Node</p>
                  <p className="text-foreground font-black text-2xl tracking-tighter">Mumbai Central</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground font-black uppercase tracking-widest">Est. Latency</p>
                  <p className="text-foreground font-black text-4xl price-mono text-primary">22<span className="text-lg">ms</span></p>
                </div>
              </div>

              {/* Decorative 3D elements */}
              <div className="absolute top-10 right-10 w-24 h-24 bg-white/30 backdrop-blur-xl border border-white/50 rounded-3xl flex items-center justify-center transform translate-z-40 shadow-2xl">
                <Layers className="w-10 h-10 text-white drop-shadow-md" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3D Features Grid */}
      <section className="py-40 bg-[#FBFBFB] relative overflow-hidden">
        <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(0,0,0,0.05) 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
        <div className="container mx-auto px-4 relative">
          <div className="text-center max-w-3xl mx-auto mb-28 space-y-6">
            <h2 className="text-6xl font-black tracking-tighter">Dimensional Service</h2>
            <p className="text-2xl text-muted-foreground font-medium">An ecosystem designed for those who demand structural excellence.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 perspective-1000">
            {[
              { icon: Zap, title: "Precision", desc: "Predictive algorithms that anticipate your energy requirements before you do." },
              { icon: ShieldCheck, title: "Security", desc: "Military-grade encryption protecting every byte of your household data." },
              { icon: Clock, title: "Velocity", desc: "Timed delivery windows with sub-minute accuracy. Time is your greatest luxury." },
              { icon: Smartphone, title: "Interface", desc: "Control your entire energy grid through our award-winning mobile portal." }
            ].map((feature, i) => (
              <div key={i} className="luxury-card p-12 group cursor-default h-full">
                <div className="w-20 h-20 rounded-3xl bg-primary/5 flex items-center justify-center mb-10 border border-primary/10 group-hover:bg-primary group-hover:shadow-2xl group-hover:shadow-primary/40 transition-all duration-500 transform translate-z-10">
                  <feature.icon className="w-9 h-9 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-3xl font-black mb-6 tracking-tight">{feature.title}</h3>
                <p className="text-muted-foreground text-lg leading-relaxed font-medium">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40">
        <div className="container mx-auto px-4">
          <div className="relative rounded-[80px] bg-foreground p-20 lg:p-32 overflow-hidden flex flex-col lg:flex-row items-center gap-24 group perspective-1000">
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/20 blur-[150px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
            
            <div className="relative z-10 flex-1 space-y-12 text-center lg:text-left transform translate-z-30">
              <h2 className="text-6xl lg:text-[90px] font-black text-white tracking-tighter leading-[0.9]">
                Sovereign <br />
                Control.
              </h2>
              <p className="text-white/60 text-2xl max-w-lg font-medium leading-relaxed">
                Step into the future of energy management. Your dashboard awaits.
              </p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-8 pt-6">
                <Button size="lg" className="three-d-btn bg-white text-black hover:bg-white/90 h-20 px-14 rounded-[24px] font-black text-xl shadow-3xl">
                  iOS Console
                </Button>
                <Button size="lg" variant="outline" className="three-d-btn border-white/20 text-white hover:bg-white/10 h-20 px-14 rounded-[24px] font-black text-xl">
                  Android Node
                </Button>
              </div>
            </div>

            <div className="relative z-10 w-full lg:w-[500px] aspect-square bg-white/[0.03] rounded-[64px] border border-white/10 backdrop-blur-3xl flex items-center justify-center shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] transform hover:rotate-y-12 hover:rotate-x-6 transition-transform duration-700">
              <div className="p-16 text-center space-y-8 transform translate-z-20">
                <div className="w-28 h-28 bg-primary/20 rounded-[32px] flex items-center justify-center mx-auto ring-1 ring-primary/30 shadow-2xl">
                  <Smartphone className="w-12 h-12 text-primary" />
                </div>
                <div className="space-y-4">
                  <p className="font-black text-white text-3xl tracking-tighter">Neural Hub</p>
                  <p className="text-white/40 text-lg leading-relaxed font-medium italic">Experience tactile <br /> digital orchestration.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}