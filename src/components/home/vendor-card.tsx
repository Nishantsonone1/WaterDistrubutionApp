'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Star, ArrowRight } from 'lucide-react';
import type { Vendor } from '@/lib/types';
import { getDistance } from '@/lib/utils';
import { useAuth } from '@/components/auth-provider';

export function VendorCard({ vendor }: { vendor: Vendor }) {
  const { user } = useAuth();
  const distance = user ? getDistance(user.lat, user.lng, vendor.latitude, vendor.longitude) : null;

  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-md">
      <CardHeader>
        <CardTitle>{vendor.name}</CardTitle>
        <CardDescription className="flex items-center gap-2 pt-1">
          <MapPin className="h-4 w-4" />
          <span>{vendor.address}</span>
        </CardDescription>
      </CardHeader>
      <CardContent className="flex items-center justify-between text-sm">
        <div className="font-semibold text-lg text-accent">₹{vendor.price_per_can} <span className="text-xs text-muted-foreground font-normal">/ can</span></div>
        <div className="flex gap-4">
          {distance && (
            <div className="flex items-center gap-1">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span>{distance} km</span>
            </div>
          )}
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
            <span>{vendor.rating.toFixed(1)}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full bg-accent hover:bg-accent/90">
            <Link href={`/vendor/${vendor.id}`}>
                Order Now <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
