import { Suspense } from 'react';
import { PageHeader } from '@/components/page-header';
import { VendorList } from '@/components/home/vendor-list';
import { RecommendedVendorsWrapper } from '@/components/home/recommended-vendors';
import { MOCK_USER } from '@/lib/mock-data'; // Using mock user for now

export default function HomePage() {
  // In a real app, you would get the user from the session
  const user = MOCK_USER;

  return (
    <div className="flex h-full flex-col">
      <PageHeader
        title={`Hi, ${user.name.split(' ')[0]}!`}
        description="Ready to order some fresh water?"
      />
      <div className="flex-1 space-y-6 overflow-y-auto px-4 pb-4">
        <RecommendedVendorsWrapper user={user} />
        
        <div>
          <h2 className="text-lg font-bold font-headline mb-3 text-foreground/80">All Vendors</h2>
          <Suspense fallback={<VendorList.Skeleton />}>
            <VendorList />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
