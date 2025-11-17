import { Suspense } from 'react';
import { getVendorRecommendations, type VendorRecommendationsInput } from '@/ai/flows/vendor-recommendations';
import { getVendors, getOrdersForUser } from '@/lib/data';
import type { Vendor, User } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Skeleton } from '../ui/skeleton';

function RecommendedVendorsSkeleton() {
    return (
        <Card className="bg-primary/20 border-accent/50">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-accent" />
                    <span>Recommended For You</span>
                </CardTitle>
                <CardDescription>AI-powered suggestions based on your preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
                <Skeleton className="h-16 w-full" />
                <Skeleton className="h-16 w-full" />
            </CardContent>
        </Card>
    );
}

export async function RecommendedVendors({ user }: { user: User }) {
  const allVendors = await getVendors();
  const pastOrders = await getOrdersForUser(user.id);

  const input: VendorRecommendationsInput = {
    userLocation: {
      latitude: user.lat,
      longitude: user.lng,
    },
    pastOrderHistory: pastOrders.map(o => o.id),
    vendorDetails: allVendors.map(v => ({
      name: v.name,
      price_per_can: v.price_per_can,
      address: v.address,
      latitude: v.latitude,
      longitude: v.longitude,
      contact: v.contact,
      rating: v.rating,
      reviews: v.reviews || [],
    })),
    // userReviews can be added here if available
  };
  
  let recommendations = [];
  try {
    recommendations = await getVendorRecommendations(input);
  } catch (error) {
    console.error("Error fetching recommendations:", error);
    // Return null or an empty component if AI fails
    return null;
  }
  
  if (!recommendations || recommendations.length === 0) {
    return null;
  }

  const recommendedVendors = recommendations
    .map(rec => {
      const vendor = allVendors.find(v => v.name === rec.vendorName);
      return vendor ? { ...vendor, reason: rec.reason } : null;
    })
    .filter(Boolean) as (Vendor & { reason: string })[];
  
  return (
    <Card className="bg-primary/20 border-accent/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-accent">
          <Sparkles className="h-5 w-5" />
          <span>Recommended For You</span>
        </CardTitle>
        <CardDescription>AI-powered suggestions based on your preferences</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {recommendedVendors.map(vendor => (
          <div key={vendor.id} className="p-3 rounded-lg bg-background/50 border">
            <h4 className="font-bold">{vendor.name}</h4>
            <p className="text-sm text-muted-foreground italic mt-1">&quot;{vendor.reason}&quot;</p>
            <div className="flex justify-between items-center mt-2">
                <div className="font-semibold text-accent">₹{vendor.price_per_can}</div>
                <Button asChild size="sm" variant="ghost" className="text-accent hover:bg-accent/10">
                    <Link href={`/vendor/${vendor.id}`}>View <ArrowRight className="ml-1 h-4 w-4" /></Link>
                </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

export function RecommendedVendorsWrapper({ user }: { user: User }) {
    return (
        <Suspense fallback={<RecommendedVendorsSkeleton />}>
            <RecommendedVendors user={user} />
        </Suspense>
    )
}
