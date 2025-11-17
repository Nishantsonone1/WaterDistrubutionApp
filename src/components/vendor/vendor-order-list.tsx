import type { Order } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '../ui/skeleton';
import { UpdateOrderStatusForm } from './update-order-status-form';

function OrderCard({ order }: { order: Order }) {
    return (
        <Card key={order.id}>
            <CardHeader>
                <CardTitle className="text-base font-bold">Order #{order.id.slice(-6)}</CardTitle>
                 <p className="text-sm text-muted-foreground pt-1">
                    {new Date(order.orderDate).toLocaleString()}
                </p>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-2 text-sm">
                <div>
                    <p className="text-muted-foreground">Quantity</p>
                    <p className="font-medium">{order.quantity} cans</p>
                </div>
                <div>
                    <p className="text-muted-foreground">Total</p>
                    <p className="font-medium">₹{order.totalPrice}</p>
                </div>
                <div className="col-span-2">
                    <p className="text-muted-foreground">Deliver To</p>
                    <p className="font-medium">{order.deliveryAddress}</p>
                </div>
            </CardContent>
            <CardFooter className="flex justify-between items-center">
                 <Badge variant={order.status === 'Delivered' ? 'default' : 'secondary'}>
                    {order.status}
                </Badge>
                {order.status === 'Pending' && (
                    <UpdateOrderStatusForm orderId={order.id} />
                )}
            </CardFooter>
        </Card>
    )
}

function VendorOrderListSkeleton() {
    return (
        <div className="space-y-4">
            <Skeleton className="h-40 w-full" />
            <Skeleton className="h-40 w-full" />
            <Skeleton className="h-40 w-full" />
        </div>
    )
}


export function VendorOrderList({ orders }: { orders: Order[]}) {
  if (orders.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-12 text-center">
        <div className="text-lg font-semibold">No orders yet</div>
        <p className="text-sm text-muted-foreground">New orders from customers will appear here.</p>
      </div>
    );
  }

  const pendingOrders = orders.filter(o => o.status === 'Pending');
  const completedOrders = orders.filter(o => o.status !== 'Pending');

  return (
    <div className='space-y-6'>
        {pendingOrders.length > 0 && (
            <div>
                <h2 className="text-lg font-bold mb-3">Pending Orders ({pendingOrders.length})</h2>
                <div className="space-y-4">
                    {pendingOrders.map(order => <OrderCard key={order.id} order={order} />)}
                </div>
            </div>
        )}

        {completedOrders.length > 0 && (
            <div>
                <h2 className="text-lg font-bold mb-3">Order History</h2>
                <div className="space-y-4">
                    {completedOrders.map(order => <OrderCard key={order.id} order={order} />)}
                </div>
            </div>
        )}
    </div>
  );
}

VendorOrderList.Skeleton = VendorOrderListSkeleton;
