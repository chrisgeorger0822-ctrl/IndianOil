"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Package, Clock, ShieldCheck, CreditCard, ChevronRight } from 'lucide-react';
import { Button } from "@/components/ui/button";

const RECENT_ORDERS = [
  { id: 'ORD-77291', date: 'Oct 24, 2023', status: 'Delivered', type: '14.2 kg', price: '₹950.50' },
  { id: 'ORD-76120', date: 'Sep 12, 2023', status: 'Delivered', type: '14.2 kg', price: '₹945.00' },
  { id: 'ORD-75882', date: 'Aug 15, 2023', status: 'Delivered', type: '14.2 kg', price: '₹945.00' },
];

export default function AccountPage() {
  return (
    <div className="container mx-auto px-4 py-12 space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-start gap-8">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold">Welcome back, Rohan</h1>
          <p className="text-steel">Consumer ID: <span className="text-white font-code">177266100234</span> · Mumbai West</p>
        </div>
        <div className="flex gap-4">
          <Button variant="outline" className="border-white/5 hover:bg-white/5">Edit Profile</Button>
          <Button className="bg-primary hover:bg-secondary">Quick Book</Button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Active Tracking */}
        <Card className="md:col-span-2 bg-card border-white/5 overflow-hidden">
          <CardHeader className="bg-white/5">
            <CardTitle className="flex items-center gap-2">
              <Package className="w-5 h-5 text-primary" /> Active Tracking
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row gap-12 items-center">
              <div className="space-y-6 flex-1">
                <div className="space-y-2">
                  <p className="text-xs text-steel font-bold uppercase tracking-wider">Estimated Delivery</p>
                  <p className="text-4xl font-bold text-white">Tomorrow, 10 AM</p>
                </div>
                {/* Tracking Stepper */}
                <div className="relative pt-8 space-y-8">
                  <div className="absolute left-[15px] top-8 h-[calc(100%-32px)] w-0.5 bg-white/5" />
                  {[
                    { label: 'Order Placed', time: '10:30 AM', active: true },
                    { label: 'Out for Delivery', time: 'Pending', active: false },
                    { label: 'Delivered', time: 'Pending', active: false },
                  ].map((s, idx) => (
                    <div key={idx} className="flex items-start gap-4 relative">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 z-10 ${
                        s.active ? 'bg-primary border-primary text-white' : 'bg-background border-white/5 text-steel'
                      }`}>
                        {s.active ? <Check className="w-4 h-4" /> : idx + 1}
                      </div>
                      <div>
                        <p className={`font-bold ${s.active ? 'text-white' : 'text-steel'}`}>{s.label}</p>
                        <p className="text-xs text-steel/50">{s.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="w-full md:w-64 h-64 rounded-2xl bg-background border border-white/5 flex items-center justify-center text-center p-6">
                <div className="space-y-4">
                  <Clock className="w-12 h-12 text-primary mx-auto opacity-50" />
                  <p className="text-sm font-medium">Tracking Map View</p>
                  <p className="text-xs text-steel">Live location updates will show here once the agent starts.</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Subsidy Info */}
        <Card className="bg-card border-white/5 h-fit">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-success" /> Subsidy (DBTL)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="p-4 rounded-xl bg-background border border-white/5 space-y-1">
              <p className="text-xs text-steel font-medium">Last Credited Amount</p>
              <p className="text-2xl font-code font-bold text-success">₹42.00</p>
              <p className="text-[10px] text-steel">Credited on Oct 15 to HDFC ****2344</p>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-steel">Total YTD</span>
                <span className="font-bold">₹252.00</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-steel">Aadhaar Linked</span>
                <span className="text-success font-bold">Verified</span>
              </div>
              <Button variant="outline" className="w-full border-white/5 text-xs h-8">View Detailed Statement</Button>
            </div>
          </CardContent>
        </Card>

        {/* Order History */}
        <Card className="md:col-span-3 bg-card border-white/5">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Orders</CardTitle>
            <Button variant="link" className="text-primary p-0">View All</Button>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/5 text-xs text-steel font-bold uppercase tracking-widest">
                    <th className="pb-4 px-4">Order ID</th>
                    <th className="pb-4 px-4">Date</th>
                    <th className="pb-4 px-4">Status</th>
                    <th className="pb-4 px-4">Type</th>
                    <th className="pb-4 px-4">Price</th>
                    <th className="pb-4 px-4"></th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {RECENT_ORDERS.map((order) => (
                    <tr key={order.id} className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors">
                      <td className="py-4 px-4 font-code text-white">{order.id}</td>
                      <td className="py-4 px-4 text-steel">{order.date}</td>
                      <td className="py-4 px-4">
                        <Badge variant="outline" className="border-success/50 text-success bg-success/10">{order.status}</Badge>
                      </td>
                      <td className="py-4 px-4 text-white font-medium">{order.type}</td>
                      <td className="py-4 px-4 text-white font-code font-bold">{order.price}</td>
                      <td className="py-4 px-4 text-right">
                        <Button variant="ghost" size="icon" className="text-steel hover:text-primary">
                          <ChevronRight className="w-4 h-4" />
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

function Check(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
