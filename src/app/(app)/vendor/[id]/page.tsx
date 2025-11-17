'use client';

import { useState, useTransition } from 'react';
import { notFound, useRouter } from 'next/navigation';
import { useFormStatus } from 'react-dom';
import Image from 'next/image';
import { ArrowLeft, Minus, Plus, Star, MapPin, Clock } from 'lucide-react';
import type { Vendor } from '@/lib/types';
import { getVendorById } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { placeOrderAction } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';

function OrderButton({ quantity }: { quantity: number }) {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      size="lg"
      className="w-full bg-accent hover:bg-accent/90"
      disabled={pending || quantity === 0}
      aria-disabled={pending || quantity === 0}
    >
      {pending ? 'Placing Order...' : 'Place Order'}
    </Button>
  );
}

export default function VendorDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { toast } = useToast();
  const [vendor, setVendor] = useState<Vendor | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [isPending, startTransition] = useTransition();

  useState(() => {
    getVendorById(params.id).then(v => {
      if(v) setVendor(v);
      setLoading(false);
    });
  });

  const handleOrderSubmit = async (formData: FormData) => {
    startTransition(async () => {
      try {
        await placeOrderAction(params.id, quantity);
        toast({
          title: 'Order Placed!',
          description: `Your order for ${quantity} can(s) has been successfully placed.`,
        });
        router.push('/orders');
      } catch (error) {
        toast({
          variant: 'destructive',
          title: 'Order Failed',
          description: 'Something went wrong. Please try again.',
        });
      }
    });
  };

  if (loading) {
    return (
        <div className="p-4 space-y-4">
            <Skeleton className="h-48 w-full" />
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-12 w-full mt-8" />
        </div>
    );
  }

  if (!vendor) {
    notFound();
  }

  const totalPrice = vendor.price_per_can * quantity;

  return (
    <div className="flex h-full flex-col">
      <header className="sticky top-0 z-10 flex items-center gap-2 border-b bg-background/80 p-2 backdrop-blur-sm">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft />
        </Button>
        <h1 className="font-bold">{vendor.name}</h1>
      </header>

      <div className="flex-1 overflow-y-auto">
        <div className="relative h-48 w-full">
            <Image
                src="https://picsum.photos/seed/water-delivery/800/400"
                alt={vendor.name}
                fill
                className="object-cover"
                data-ai-hint="water glass"
            />
        </div>
        
        <div className="p-4 space-y-4">
            <h2 className="text-2xl font-bold font-headline">{vendor.name}</h2>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400"/>
                    <span>{vendor.rating} ({vendor.reviews?.length || 0} reviews)</span>
                </div>
                <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4"/>
                    <span>{vendor.delivery_time_estimate}</span>
                </div>
            </div>
            <p className="text-sm flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 shrink-0"/>
                <span>{vendor.address}</span>
            </p>
        </div>
      </div>

      <footer className="sticky bottom-0 border-t bg-background p-4 space-y-4">
        <div className="flex items-center justify-between">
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
        <div className="flex items-center justify-between">
            <p className="font-medium">Total Price</p>
            <p className="text-2xl font-bold text-accent">₹{totalPrice}</p>
        </div>
        <form action={handleOrderSubmit}>
            <input type="hidden" name="vendorId" value={vendor.id} />
            <input type="hidden" name="quantity" value={quantity} />
            <OrderButton quantity={quantity} />
        </form>
        <p className="text-xs text-center text-muted-foreground">Payment mode: Cash on Delivery</p>
      </footer>
    </div>
  );
}
