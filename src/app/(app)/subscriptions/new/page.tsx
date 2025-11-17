'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { addDays, format, isBefore, startOfToday } from 'date-fns';
import { Calendar as CalendarIcon, Minus, Plus, ArrowLeft, ChevronDown } from 'lucide-react';
import type { DateRange } from 'react-day-picker';
import { MOCK_VENDORS } from '@/lib/mock-data';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import type { SubscriptionPlan, Vendor } from '@/lib/types';

export default function NewSubscriptionPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [vendor, setVendor] = useState<Vendor | undefined>(undefined);
  const [quantity, setQuantity] = useState(1);
  const [plan, setPlan] = useState<SubscriptionPlan>('weekly');
  const [days, setDays] = useState<Date[] | undefined>([]);

  const handleSubmit = () => {
    if (!vendor) {
      toast({ variant: 'destructive', title: 'Please select a vendor.' });
      return;
    }
    if (!days || days.length === 0) {
      toast({ variant: 'destructive', title: 'Please select at least one delivery day.' });
      return;
    }

    // In a real app, this would call a server action to create the subscription
    console.log({
      vendorId: vendor.id,
      quantity,
      plan,
      schedule: days.map(day => format(day, 'EEE')),
      startDate: format(days[0], 'yyyy-MM-dd'),
    });

    toast({
      title: 'Subscription Created!',
      description: `Your ${plan} subscription with ${vendor.name} is now active.`,
    });
    router.push('/subscriptions');
  };

  return (
    <div className="flex h-full flex-col">
      <header className="sticky top-0 z-10 flex items-center gap-2 border-b bg-background/80 p-2 backdrop-blur-sm">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft />
        </Button>
        <h1 className="font-bold">New Subscription</h1>
      </header>

      <div className="flex-1 space-y-6 overflow-y-auto p-4">
        <div className="grid gap-2">
          <Label htmlFor="vendor">Select Vendor</Label>
          <Select onValueChange={(vendorId) => setVendor(MOCK_VENDORS.find(v => v.id === vendorId))}>
            <SelectTrigger id="vendor">
              <SelectValue placeholder="Choose a water vendor" />
            </SelectTrigger>
            <SelectContent>
              {MOCK_VENDORS.map(v => (
                <SelectItem key={v.id} value={v.id}>
                  {v.name} (₹{v.price_per_can}/can)
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-2">
            <Label>Cans per Delivery</Label>
            <div className="flex items-center justify-between rounded-md border p-2">
                <p className="font-medium">Quantity</p>
                <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon" onClick={() => setQuantity(q => Math.max(1, q - 1))}>
                    <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-10 text-center font-bold text-lg">{quantity}</span>
                    <Button variant="outline" size="icon" onClick={() => setQuantity(q => q + 1)}>
                    <Plus className="h-4 w-4" />
                    </Button>
                </div>
            </div>
        </div>

        <div className="grid gap-2">
          <Label htmlFor="plan">Subscription Plan</Label>
          <Select value={plan} onValueChange={(value) => setPlan(value as SubscriptionPlan)}>
            <SelectTrigger id="plan">
              <SelectValue placeholder="Choose a plan" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="weekly">Weekly</SelectItem>
              <SelectItem value="bi-weekly">Bi-weekly</SelectItem>
              <SelectItem value="monthly">Monthly</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-2">
          <Label>Select Delivery Days</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant={'outline'}
                className={cn(
                  'w-full justify-start text-left font-normal',
                  !days && 'text-muted-foreground'
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {days && days.length > 0
                  ? `${days.length} day(s) selected`
                  : 'Pick your delivery dates'}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="multiple"
                min={1}
                selected={days}
                onSelect={setDays}
                disabled={(date) => isBefore(date, startOfToday())}
                initialFocus
              />
            </PopoverContent>
          </Popover>
           <p className="text-xs text-muted-foreground">You can select multiple dates for your delivery.</p>
        </div>
      </div>
      <footer className="sticky bottom-0 border-t bg-background p-4">
        <Button size="lg" className="w-full" onClick={handleSubmit}>
          Create Subscription
        </Button>
      </footer>
    </div>
  );
}
