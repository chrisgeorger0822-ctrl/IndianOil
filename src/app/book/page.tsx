"use client"

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, ChevronRight, Package, MapPin, CreditCard, Flame } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const STEPS = [
  { id: 1, name: 'Selection', icon: Package },
  { id: 2, name: 'Details', icon: MapPin },
  { id: 3, name: 'Payment', icon: CreditCard },
];

export default function BookPage() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const nextStep = () => {
    setLoading(true);
    setTimeout(() => {
      setStep(s => s + 1);
      setLoading(false);
    }, 600);
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Book Your Cylinder</h1>
        <p className="text-steel">Quick 3-step process to get your energy delivered.</p>
      </div>

      {/* Stepper */}
      <div className="flex items-center justify-between max-w-lg mx-auto relative px-4">
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white/5 -translate-y-1/2 -z-10" />
        {STEPS.map((s, idx) => (
          <div key={s.id} className="flex flex-col items-center gap-2">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
              step >= s.id ? 'bg-primary border-primary text-white' : 'bg-background border-white/10 text-steel'
            }`}>
              {step > s.id ? <Check className="w-5 h-5" /> : <s.icon className="w-5 h-5" />}
            </div>
            <span className={`text-xs font-bold uppercase tracking-wider ${
              step >= s.id ? 'text-primary' : 'text-steel'
            }`}>{s.name}</span>
          </div>
        ))}
      </div>

      <div className="min-h-[400px]">
        {step === 1 && (
          <Card className="bg-card border-white/5">
            <CardContent className="p-8 space-y-8">
              <h2 className="text-2xl font-bold">Select Cylinder Type</h2>
              <RadioGroup defaultValue="14.2kg" className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { id: '5kg', label: '5 kg Small', price: '₹350.25' },
                  { id: '14.2kg', label: '14.2 kg Domestic', price: '₹950.50' },
                  { id: '19kg', label: '19 kg Commercial', price: '₹1,900.75' },
                ].map((type) => (
                  <Label
                    key={type.id}
                    htmlFor={type.id}
                    className="cursor-pointer"
                  >
                    <RadioGroupItem value={type.id} id={type.id} className="sr-only" />
                    <div className={`p-6 rounded-2xl border-2 transition-all space-y-4 text-center hover:border-primary/50 ${
                      // This is a mock selection logic for UI
                      type.id === '14.2kg' ? 'border-primary bg-primary/5' : 'border-white/5 bg-background'
                    }`}>
                      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                        <Flame className="w-8 h-8 text-primary" />
                      </div>
                      <div>
                        <p className="font-bold text-lg text-white">{type.label}</p>
                        <p className="text-2xl font-code text-primary">{type.price}</p>
                      </div>
                    </div>
                  </Label>
                ))}
              </RadioGroup>
              <div className="flex justify-end pt-4">
                <Button onClick={nextStep} className="bg-primary hover:bg-secondary h-12 px-8">
                  Continue to Address <ChevronRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {step === 2 && (
          <Card className="bg-card border-white/5">
            <CardContent className="p-8 space-y-8">
              <h2 className="text-2xl font-bold">Delivery Details</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Consumer Number</Label>
                  <Input placeholder="Enter your 17-digit number" className="bg-background border-white/5" />
                </div>
                <div className="space-y-2">
                  <Label>Phone Number</Label>
                  <Input placeholder="+91 XXXX XXX XXX" className="bg-background border-white/5" />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <Label>Delivery Address</Label>
                  <Input placeholder="Search location or enter manually" className="bg-background border-white/5" />
                </div>
                <div className="space-y-2">
                  <Label>Preferred Slot</Label>
                  <RadioGroup defaultValue="morning" className="flex gap-4">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="morning" id="morning" />
                      <Label htmlFor="morning">Morning</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="afternoon" id="afternoon" />
                      <Label htmlFor="afternoon">Afternoon</Label>
                    </div>
                  </RadioGroup>
                </div>
              </div>
              <div className="flex justify-between pt-4">
                <Button variant="ghost" onClick={() => setStep(1)} className="text-steel hover:text-white">Back</Button>
                <Button onClick={nextStep} className="bg-primary hover:bg-secondary h-12 px-8">
                  Proceed to Payment <ChevronRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {step === 3 && (
          <Card className="bg-card border-white/5">
            <CardContent className="p-12 text-center space-y-8">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <CreditCard className="w-10 h-10 text-primary" />
              </div>
              <h2 className="text-3xl font-bold">Complete Payment</h2>
              <p className="text-steel max-w-sm mx-auto">
                Securely pay ₹950.50 using UPI, Cards, or Net Banking.
              </p>
              <div className="flex flex-col gap-4 max-w-xs mx-auto">
                <Button className="bg-[#1D212F] border border-white/10 text-white h-14 hover:bg-white/5">
                   Pay via Razorpay
                </Button>
                <Button variant="link" onClick={() => setStep(2)} className="text-steel">Edit Details</Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
