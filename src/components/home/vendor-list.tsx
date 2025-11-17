import { getVendors } from '@/lib/data';
import { VendorCard } from './vendor-card';
import { Skeleton } from '@/components/ui/skeleton';

function VendorListSkeleton() {
    return (
        <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
                <Skeleton key={i} className="h-48 w-full rounded-lg" />
            ))}
        </div>
    )
}

export async function VendorList() {
  const vendors = await getVendors();

  if (!vendors.length) {
    return <p>No vendors found nearby.</p>;
  }

  return (
    <div className="space-y-4">
      {vendors.map(vendor => (
        <VendorCard key={vendor.id} vendor={vendor} />
      ))}
    </div>
  );
}

VendorList.Skeleton = VendorListSkeleton;
