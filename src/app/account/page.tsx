"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Package, Clock, ShieldCheck, CreditCard, ChevronRight, Check, MapPin, Download, AlertCircle } from 'lucide-react';
import { Button } from "@/components/ui/button";

const RECENT_ORDERS = [
  { id: 'ORD-77291', date: 'Oct 24, 2023', status: 'Delivered', type: '14.2 kg', price: '₹950.50' },
  { id: 'ORD-76120', date: 'Sep 12, 2023', status: 'Delivered', type: '14.2 kg', price: '₹945.00' },
  { id: 'ORD-75882', date: 'Aug 15, 2023', status: 'Delivered', type: '14.2 kg', price: '₹945.00' },
];

export default function AccountPage() {
  return (
    <div className="container mx-auto px-4 py-16 space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-start gap-8">
        <div className="space-y-4">
          <h1 className="text-5xl font-extrabold tracking-tighter">Dashboard</h1>
          <div className="flex items-center gap-3">
            <p className="text-muted-foreground font-medium">Consumer ID: <span className="text-white font-code">177266100234</span></p>
            <div className="w-1 h-1 bg-white/20 rounded-full" />
            <p className="text-muted-foreground">Mumbai West</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="border-white/10 rounded-2xl h-12 px-6 hover:bg-white/5">Settings</Button>
          <Button className="bg-primary hover:bg-primary/90 rounded-2xl h-12 px-8 font-bold shadow-lg shadow-primary/20">Book Refill</Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Active Tracking */}
        <Card className="lg:col-span-2 bg-card/40 border-white/5 rounded-[32px] overflow-hidden">
          <CardHeader className="bg-white/5 px-10 py-8 border-b border-white/5">
            <CardTitle className="flex items-center gap-3 text-xl">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Package className="w-5 h-5 text-primary" />
              </div>
              Order Tracking
            </CardTitle>
          </CardHeader>
          <CardContent className="p-10">
            <div className="grid md:grid-cols-2 gap-16 items-start">
              <div className="space-y-10">
                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">Status: Out for Delivery</p>
                  <p className="text-4xl font-extrabold tracking-tight">Today, 11:30 AM</p>
                </div>
                {/* Custom Vertical Stepper */}
                <div className="relative space-y-10 pl-2">
                  <div className="absolute left-[15px] top-2 h-[calc(100%-16px)] w-0.5 bg-white/5" />
                  {[
                    { label: 'Booking Confirmed', time: 'Yesterday, 8:42 PM', done: true },
                    { label: 'Cylinder Dispatched', time: 'Today, 9:15 AM', done: true },
                    { label: 'Delivery in Progress', time: 'Active Now', current: true },
                  ].map((s, idx) => (
                    <div key={idx} className="flex items-start gap-6 relative">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 z-10 transition-colors ${
                        s.done ? 'bg-success border-success text-white' : 
                        s.current ? 'bg-primary border-primary text-white animate-pulse' : 'bg-background border-white/10 text-muted-foreground'
                      }`}>
                        {s.done ? <Check className="w-4 h-4" /> : idx + 1}
                      </div>
                      <div className="space-y-1">
                        <p className={`font-bold ${s.done || s.current ? 'text-white' : 'text-muted-foreground'}`}>{s.label}</p>
                        <p className="text-xs text-muted-foreground font-medium">{s.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="aspect-square rounded-[32px] bg-background/50 border border-white/5 relative overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]"></div>
                  <div className="text-center p-8 space-y-4 relative z-10">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <MapPin className="w-8 h-8 text-primary animate-bounce" />
                    </div>
                    <p className="font-bold">Live Map Tracking</p>
                    <p className="text-xs text-muted-foreground leading-relaxed">Your delivery partner <span className="text-white font-bold">Rahul S.</span> is 1.2km away from your location.</p>
                  </div>
                </div>
                <div className="p-5 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-card border border-white/10" />
                    <div>
                      <p className="text-sm font-bold">Contact Partner</p>
                      <p className="text-xs text-muted-foreground">+91 98XXX XXX21</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="rounded-xl h-9 border-white/10">Call</Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Subsidy Info */}
        <div className="space-y-8 h-fit">
          <Card className="bg-card/40 border-white/5 rounded-[32px] overflow-hidden">
            <CardHeader className="p-8 pb-4">
              <CardTitle className="text-lg flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-success" />
                Subsidy Wallet
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 pt-0 space-y-6">
              <div className="p-6 rounded-2xl bg-background/50 border border-white/5 space-y-2">
                <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">Last Credit Amount</p>
                <p className="text-3xl font-code font-bold text-success">₹42.00</p>
                <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                  <Check className="w-3 h-3" /> Credited to HDFC ****2344
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Status</span>
                  <span className="text-success font-bold">Active</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Aadhaar Linked</span>
                  <span className="text-white font-bold">Verified</span>
                </div>
              </div>
              <Button variant="outline" className="w-full rounded-xl border-white/10 text-xs font-bold h-10">
                View Ledger
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-card/40 border-white/5 rounded-[32px] p-8 flex items-center gap-4 border-l-4 border-l-primary">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
              <AlertCircle className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm font-bold">Safety Inspection Due</p>
              <p className="text-xs text-muted-foreground">Your mandatory 2-year safety check is pending. Schedule now.</p>
            </div>
          </Card>
        </div>

        {/* Order History */}
        <Card className="lg:col-span-3 bg-card/40 border-white/5 rounded-[32px] overflow-hidden">
          <CardHeader className="px-10 py-8 flex flex-row items-center justify-between border-b border-white/5">
            <CardTitle className="text-xl">Purchase History</CardTitle>
            <Button variant="ghost" className="text-primary font-bold hover:bg-primary/5">Download Statement</Button>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/5 text-[10px] text-muted-foreground font-bold uppercase tracking-[0.2em]">
                    <th className="py-6 px-10">Order Reference</th>
                    <th className="py-6 px-10">Date</th>
                    <th className="py-6 px-10">Status</th>
                    <th className="py-6 px-10">Category</th>
                    <th className="py-6 px-10">Amount</th>
                    <th className="py-6 px-10 text-right">Invoice</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {RECENT_ORDERS.map((order) => (
                    <tr key={order.id} className="border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors">
                      <td className="py-6 px-10 font-code font-bold text-white">{order.id}</td>
                      <td className="py-6 px-10 text-muted-foreground">{order.date}</td>
                      <td className="py-6 px-10">
                        <Badge variant="outline" className="rounded-full px-3 py-1 border-success/30 text-success bg-success/5 text-[10px] font-bold uppercase tracking-widest">
                          {order.status}
                        </Badge>
                      </td>
                      <td className="py-6 px-10 text-white font-medium">{order.type} Domestic</td>
                      <td className="py-6 px-10 text-white font-code font-bold text-lg">{order.price}</td>
                      <td className="py-6 px-10 text-right">
                        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                          <Download className="w-4 h-4" />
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