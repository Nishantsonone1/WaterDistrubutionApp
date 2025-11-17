import { getOrdersForUser } from '@/lib/data';
import { MOCK_USER } from '@/lib/mock-data';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export default async function OrdersPage() {
  const user = MOCK_USER;
  const orders = await getOrdersForUser(user.id);

  return (
    <div className="flex h-full flex-col">
      <PageHeader
        title="My Orders"
        description="View your order history"
      />
      <div className="flex-1 space-y-4 overflow-y-auto px-4 pb-4">
        {orders.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
            <p className="font-semibold">No orders yet!</p>
            <p className="text-sm">Place your first order from the home screen.</p>
          </div>
        ) : (
          orders.map(order => (
            <Card key={order.id}>
              <CardHeader>
                <CardTitle className="text-base font-bold">{order.vendorName}</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <p className="text-muted-foreground">Order ID</p>
                  <p className="font-medium">{order.id}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Date</p>
                  <p className="font-medium">{new Date(order.orderDate).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Quantity</p>
                  <p className="font-medium">{order.quantity} cans</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Total</p>
                  <p className="font-medium">₹{order.totalPrice}</p>
                </div>
              </CardContent>
              <CardFooter>
                 <Badge variant={order.status === 'Delivered' ? 'default' : 'secondary'} className={cn(order.status === 'Delivered' && "bg-green-600 text-white", order.status === 'Cancelled' && "bg-destructive")}>
                    {order.status}
                </Badge>
              </CardFooter>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
