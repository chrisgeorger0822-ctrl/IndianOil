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
    <div className="container mx-auto px-4 py-16 space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-start gap-8">
        <div className="space-y-2">
          <h1 className="text-5xl font-extrabold tracking-tight text-foreground">My Account</h1>
          <div className="flex items-center gap-3">
            <p className="text-muted-foreground font-bold text-sm">Customer ID: <span className="text-foreground font-code">177266100234</span></p>
            <div className="w-1.5 h-1.5 bg-primary rounded-full" />
            <p className="text-muted-foreground font-bold text-sm">Mumbai, Maharashtra</p>
          </div>
        </div>
        <div className="flex gap-4">
          <Button variant="outline" className="border-border rounded-xl h-12 px-6 font-bold text-sm">Edit Profile</Button>
          <Button className="bg-primary hover:bg-primary/90 rounded-xl h-12 px-8 font-bold text-sm shadow-lg shadow-primary/20">Book Refill</Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Active Order Tracking */}
        <Card className="lg:col-span-2 rounded-[32px] overflow-hidden border-border shadow-lg">
          <CardHeader className="bg-muted/30 px-10 py-8 border-b border-border">
            <CardTitle className="flex items-center gap-3 text-2xl font-bold">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Package className="w-5 h-5 text-primary" />
              </div>
              Track My Order
            </CardTitle>
          </CardHeader>
          <CardContent className="p-10">
            <div className="grid md:grid-cols-2 gap-12 items-start">
              <div className="space-y-8">
                <div className="space-y-2">
                  <p className="text-[10px] text-primary font-black uppercase tracking-wider">Status: Out for Delivery</p>
                  <p className="text-4xl font-extrabold tracking-tight text-foreground">Coming Today</p>
                </div>
                {/* Stepper */}
                <div className="relative space-y-8 pl-2">
                  <div className="absolute left-[15px] top-2 h-[calc(100%-20px)] w-0.5 bg-border" />
                  {[
                    { label: 'Booking Confirmed', time: 'Yesterday, 8:42 PM', done: true },
                    { label: 'Cylinder Dispatched', time: 'Today, 9:15 AM', done: true },
                    { label: 'Near Your Location', time: 'Active Now', current: true },
                  ].map((s, idx) => (
                    <div key={idx} className="flex items-start gap-6 relative">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 z-10 ${
                        s.done ? 'bg-success border-success text-white' : 
                        s.current ? 'bg-primary border-primary text-white animate-pulse' : 'bg-white border-border text-muted-foreground'
                      }`}>
                        {s.done ? <Check className="w-4 h-4" /> : idx + 1}
                      </div>
                      <div className="space-y-1">
                        <p className={`text-base font-bold ${s.done || s.current ? 'text-foreground' : 'text-muted-foreground'}`}>{s.label}</p>
                        <p className="text-xs text-muted-foreground font-medium">{s.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="aspect-video rounded-3xl bg-muted/50 border border-border relative overflow-hidden flex flex-col items-center justify-center p-8 text-center group shadow-inner">
                  <MapPin className="w-10 h-10 text-primary animate-bounce mb-4" />
                  <p className="font-bold text-lg">Live Map View</p>
                  <p className="text-xs text-muted-foreground leading-relaxed mt-2">Our delivery partner <span className="text-foreground font-bold">Rahul S.</span> is 1km away from your home.</p>
                </div>
                <div className="p-5 rounded-2xl bg-muted/50 border border-border flex items-center justify-between shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-white border border-border" />
                    <div>
                      <p className="text-sm font-bold">Call Delivery Man</p>
                      <p className="text-xs text-muted-foreground font-medium">+91 98XXX XXX21</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="rounded-lg h-10 px-4 font-bold text-xs">Call Now</Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Subsidy & Safety */}
        <div className="space-y-8">
          <Card className="rounded-[32px] border-border shadow-lg">
            <CardHeader className="p-8 pb-4">
              <CardTitle className="text-xl font-bold flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-success" />
                Subsidy Status
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 pt-0 space-y-6">
              <div className="p-6 rounded-2xl bg-success/5 border border-success/10 space-y-2">
                <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider">Last Payment Received</p>
                <p className="text-3xl font-code font-bold text-success">₹42.00</p>
                <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground font-medium">
                  <Check className="w-3 h-3" /> Sent to HDFC Bank ****2344
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-muted-foreground">KYC Status</span>
                  <span className="text-success uppercase tracking-wider">Verified</span>
                </div>
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-muted-foreground">Linked Aadhaar</span>
                  <span className="text-foreground">XXXX XXXX 1234</span>
                </div>
              </div>
              <Button variant="outline" className="w-full rounded-xl border-border font-bold text-xs h-10">
                View Past Payments
              </Button>
            </CardContent>
          </Card>

          <Card className="rounded-[32px] p-8 flex items-center gap-4 border-l-4 border-l-primary bg-white shadow-lg">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
              <AlertCircle className="w-6 h-6 text-primary" />
            </div>
            <div className="space-y-1">
              <p className="text-base font-bold tracking-tight">Safety Check Due</p>
              <p className="text-xs text-muted-foreground font-medium leading-tight">Your 2-year safety inspection is pending. Schedule a visit today.</p>
            </div>
          </Card>
        </div>

        {/* Order History */}
        <Card className="lg:col-span-3 rounded-[32px] overflow-hidden border-border shadow-lg">
          <CardHeader className="px-10 py-8 border-b border-border flex flex-row items-center justify-between">
            <CardTitle className="text-2xl font-bold">Past Bookings</CardTitle>
            <Button variant="ghost" className="text-primary font-bold text-xs">Download All Bills</Button>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-muted/30 text-[10px] text-muted-foreground font-bold uppercase tracking-wider">
                    <th className="py-6 px-10">Order ID</th>
                    <th className="py-6 px-10">Date</th>
                    <th className="py-6 px-10">Status</th>
                    <th className="py-6 px-10">Cylinder Size</th>
                    <th className="py-6 px-10">Amount Paid</th>
                    <th className="py-6 px-10 text-right">Invoice</th>
                  </tr>
                </thead>
                <tbody className="text-sm font-medium">
                  {RECENT_ORDERS.map((order) => (
                    <tr key={order.id} className="border-b border-border last:border-0 hover:bg-muted/20 transition-all">
                      <td className="py-6 px-10 font-code font-bold">{order.id}</td>
                      <td className="py-6 px-10 text-muted-foreground">{order.date}</td>
                      <td className="py-6 px-10">
                        <Badge variant="outline" className="rounded-full px-3 py-1 border-success/30 text-success bg-success/5 text-[9px] font-bold">
                          {order.status}
                        </Badge>
                      </td>
                      <td className="py-6 px-10 text-foreground">{order.type} Indane</td>
                      <td className="py-6 px-10 text-foreground font-code font-bold">{order.price}</td>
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
