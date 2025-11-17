import { getSubscriptionsForUser } from '@/lib/data';
import { MOCK_USER } from '@/lib/mock-data';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function SubscriptionsPage() {
  const user = MOCK_USER;
  const subscriptions = await getSubscriptionsForUser(user.id);

  return (
    <div className="flex h-full flex-col">
      <PageHeader
        title="My Subscriptions"
        description="Manage your recurring deliveries"
      >
        <Button asChild>
          <Link href="/subscriptions/new">+ New</Link>
        </Button>
      </PageHeader>

      <div className="flex-1 space-y-4 overflow-y-auto px-4 pb-4">
        {subscriptions.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
            <p className="font-semibold">No active subscriptions.</p>
            <p className="text-sm">Create a new subscription to get regular deliveries.</p>
          </div>
        ) : (
          subscriptions.map(sub => (
            <Card key={sub.id}>
              <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle className="text-base font-bold">{sub.vendorName}</CardTitle>
                        <CardDescription className="capitalize">{sub.plan} Plan</CardDescription>
                    </div>
                    <Badge variant={sub.isActive ? 'default' : 'secondary'} className={sub.isActive ? "bg-green-600 text-white" : ""}>
                        {sub.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                </div>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Cans / Delivery</p>
                  <p className="font-medium">{sub.cansPerDelivery}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Started On</p>
                  <p className="font-medium">{new Date(sub.startDate).toLocaleDateString()}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-muted-foreground">Delivery Days</p>
                  <div className="flex gap-2 mt-1">
                    {sub.schedule.map(day => (
                        <Badge key={day} variant="outline">{day}</Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">Manage Subscription</Button>
              </CardFooter>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
