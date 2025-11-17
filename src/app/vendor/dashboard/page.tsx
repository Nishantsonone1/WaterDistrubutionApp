import { getOrdersForVendor } from '@/lib/data';
import { MOCK_VENDOR_USER } from '@/lib/mock-data';
import { PageHeader } from '@/components/page-header';
import { VendorOrderList } from '@/components/vendor/vendor-order-list';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { VendorStats } from '@/components/vendor/vendor-stats';
import { ThemeToggle } from '@/components/theme-toggle';

export const dynamic = 'force-dynamic';

export default async function VendorDashboardPage() {
  const vendorUser = MOCK_VENDOR_USER;
  if (!vendorUser.vendorId) {
    return <div>Error: Not a valid vendor account.</div>
  }

  const orders = await getOrdersForVendor(vendorUser.vendorId);

  return (
    <div className="flex h-full flex-col">
      <PageHeader
        title={`${vendorUser.name}`}
        description="Here are your incoming orders."
      >
        <ThemeToggle />
      </PageHeader>
      <div className="flex-1 space-y-6 overflow-y-auto px-4 pb-4">
        <Suspense fallback={<VendorStats.Skeleton />}>
            <VendorStats orders={orders} />
        </Suspense>
        <Suspense fallback={<VendorOrderList.Skeleton />}>
            <VendorOrderList orders={orders} />
        </Suspense>
      </div>
    </div>
  );
}
