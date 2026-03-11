"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Package, ShieldCheck, Check, MapPin, Download, AlertCircle } from 'lucide-react';
import { Button } from "@/components/ui/button";

const RECENT_ORDERS = [
  { id: 'ORD-77291', date: 'Oct 24, 2023', status: 'Delivered', type: '14.2 kg', price: '₹950.50' },
  { id: 'ORD-76120', date: 'Sep 12, 2023', status: 'Delivered', type: '14.2 kg', price: '₹945.00' },
  { id: 'ORD-75882', date: 'Aug 15, 2023', status: 'Delivered', type: '14.2 kg', price: '₹945.00' },
];

export default function AccountPage() {
  return (
    <div className="container mx-auto px-4 py-20 space-y-16">
      <div className="flex flex-col md:flex-row justify-between items-start gap-10">
        <div className="space-y-4">
          <h1 className="text-6xl font-extrabold tracking-tighter text-foreground">Elite Dashboard</h1>
          <div className="flex items-center gap-4">
            <p className="text-muted-foreground font-bold">Luxe ID: <span className="text-foreground font-code">177266100234</span></p>
            <div className="w-1.5 h-1.5 bg-primary rounded-full" />
            <p className="text-muted-foreground font-bold">Mumbai Metropolitan</p>
          </div>
        </div>
        <div className="flex gap-4">
          <Button variant="outline" className="border-border rounded-2xl h-14 px-8 font-bold text-lg hover:bg-muted">Preferences</Button>
          <Button className="bg-primary hover:bg-primary/90 rounded-2xl h-14 px-10 font-extrabold text-lg shadow-2xl shadow-primary/30">Priority Refill</Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-10">
        {/* Active Tracking */}
        <Card className="lg:col-span-2 luxury-card overflow-hidden">
          <CardHeader className="bg-muted/30 px-12 py-10 border-b border-border">
            <CardTitle className="flex items-center gap-4 text-2xl font-extrabold">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                <Package className="w-6 h-6 text-primary" />
              </div>
              Consignment Tracking
            </CardTitle>
          </CardHeader>
          <CardContent className="p-12">
            <div className="grid md:grid-cols-2 gap-20 items-start">
              <div className="space-y-12">
                <div className="space-y-3">
                  <p className="text-xs text-primary font-black uppercase tracking-[0.3em]">Status: In Transit</p>
                  <p className="text-5xl font-extrabold tracking-tight text-foreground">Today, 11:30 AM</p>
                </div>
                {/* Custom Vertical Stepper */}
                <div className="relative space-y-12 pl-3">
                  <div className="absolute left-[19px] top-2 h-[calc(100%-20px)] w-0.5 bg-border" />
                  {[
                    { label: 'Booking Confirmed', time: 'Yesterday, 8:42 PM', done: true },
                    { label: 'Inventory Dispatched', time: 'Today, 9:15 AM', done: true },
                    { label: 'Concierge Arriving', time: 'Active Now', current: true },
                  ].map((s, idx) => (
                    <div key={idx} className="flex items-start gap-8 relative">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 z-10 transition-all ${
                        s.done ? 'bg-success border-success text-white shadow-lg shadow-success/20' : 
                        s.current ? 'bg-primary border-primary text-white animate-pulse shadow-lg shadow-primary/20' : 'bg-white border-border text-muted-foreground'
                      }`}>
                        {s.done ? <Check className="w-5 h-5" /> : idx + 1}
                      </div>
                      <div className="space-y-2">
                        <p className={`text-lg font-extrabold ${s.done || s.current ? 'text-foreground' : 'text-muted-foreground'}`}>{s.label}</p>
                        <p className="text-sm text-muted-foreground font-bold tracking-tight">{s.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="space-y-8">
                <div className="aspect-square rounded-[48px] bg-muted/50 border-2 border-border relative overflow-hidden flex items-center justify-center group shadow-inner">
                  <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#000000_1.5px,transparent_1.5px)] [background-size:24px_24px]"></div>
                  <div className="text-center p-12 space-y-6 relative z-10">
                    <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 ring-8 ring-primary/5">
                      <MapPin className="w-10 h-10 text-primary animate-bounce" />
                    </div>
                    <p className="font-black text-2xl tracking-tight">Live Precision Map</p>
                    <p className="text-sm text-muted-foreground leading-relaxed font-medium">Your dedicated partner <span className="text-foreground font-black">Rahul S.</span> is 1.2km from your estate.</p>
                  </div>
                </div>
                <div className="p-6 rounded-3xl bg-muted/50 border-2 border-border flex items-center justify-between shadow-sm">
                  <div className="flex items-center gap-5">
                    <div className="w-14 h-14 rounded-2xl bg-white border border-border shadow-sm" />
                    <div>
                      <p className="text-base font-black">Direct Contact</p>
                      <p className="text-sm text-muted-foreground font-bold tracking-tight">+91 98XXX XXX21</p>
                    </div>
                  </div>
                  <Button variant="outline" size="lg" className="rounded-2xl h-12 border-border font-black text-sm">Call Now</Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Subsidy Info */}
        <div className="space-y-10 h-fit">
          <Card className="luxury-card overflow-hidden">
            <CardHeader className="p-10 pb-6">
              <CardTitle className="text-xl font-extrabold flex items-center gap-3">
                <ShieldCheck className="w-6 h-6 text-success" />
                Benefit Wallet
              </CardTitle>
            </CardHeader>
            <CardContent className="p-10 pt-0 space-y-8">
              <div className="p-8 rounded-[32px] bg-muted/30 border-2 border-border space-y-3">
                <p className="text-[10px] text-muted-foreground font-black uppercase tracking-[0.3em]">Last Disbursement</p>
                <p className="text-4xl font-code font-black text-success">₹42.00</p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground font-bold">
                  <Check className="w-4 h-4" /> Settled to HDFC ****2344
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm font-bold">
                  <span className="text-muted-foreground">Account Status</span>
                  <span className="text-success font-black uppercase tracking-wider text-[10px]">Verified Elite</span>
                </div>
                <div className="flex justify-between items-center text-sm font-bold">
                  <span className="text-muted-foreground">Biometric Linked</span>
                  <span className="text-foreground font-black">Active</span>
                </div>
              </div>
              <Button variant="outline" className="w-full rounded-2xl border-2 border-border font-black text-sm h-12">
                Download Ledger
              </Button>
            </CardContent>
          </Card>

          <Card className="luxury-card p-10 flex items-center gap-6 border-l-8 border-l-primary">
            <div className="w-16 h-16 rounded-[24px] bg-primary/10 flex items-center justify-center shrink-0">
              <AlertCircle className="w-8 h-8 text-primary" />
            </div>
            <div className="space-y-1">
              <p className="text-lg font-black tracking-tight">Safety Protocol</p>
              <p className="text-sm text-muted-foreground font-medium leading-tight">Your biennial safety certification is due. Schedule a boutique inspection.</p>
            </div>
          </Card>
        </div>

        {/* Order History */}
        <Card className="lg:col-span-3 luxury-card overflow-hidden">
          <CardHeader className="px-12 py-10 flex flex-col md:flex-row items-center justify-between border-b border-border">
            <CardTitle className="text-3xl font-extrabold">Reservation Archive</CardTitle>
            <Button variant="ghost" className="text-primary font-black uppercase tracking-widest text-xs hover:bg-primary/5">Export Statement</Button>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-muted/30 text-[11px] text-muted-foreground font-black uppercase tracking-[0.3em]">
                    <th className="py-8 px-12">Serial Ref</th>
                    <th className="py-8 px-12">Date</th>
                    <th className="py-8 px-12">Status</th>
                    <th className="py-8 px-12">Specification</th>
                    <th className="py-8 px-12">Value</th>
                    <th className="py-8 px-12 text-right">Documents</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {RECENT_ORDERS.map((order) => (
                    <tr key={order.id} className="border-b border-border last:border-0 hover:bg-muted/20 transition-all duration-300">
                      <td className="py-8 px-12 font-code font-black text-foreground">{order.id}</td>
                      <td className="py-8 px-12 text-muted-foreground font-bold">{order.date}</td>
                      <td className="py-8 px-12">
                        <Badge variant="outline" className="rounded-full px-4 py-1.5 border-success/30 text-success bg-success/5 text-[10px] font-black uppercase tracking-[0.2em]">
                          {order.status}
                        </Badge>
                      </td>
                      <td className="py-8 px-12 text-foreground font-extrabold">{order.type} Luxe</td>
                      <td className="py-8 px-12 text-foreground font-code font-black text-xl">{order.price}</td>
                      <td className="py-8 px-12 text-right">
                        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary transition-colors">
                          <Download className="w-5 h-5" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}