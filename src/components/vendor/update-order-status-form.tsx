'use client';

import { useFormStatus } from 'react-dom';
import { updateOrderStatusAction } from '@/lib/actions';
import { Button } from '../ui/button';
import { Check, X } from 'lucide-react';

function FormButtons() {
    const { pending } = useFormStatus();
    return (
        <div className="flex gap-2">
            <Button size="sm" type="submit" name="status" value="Delivered" disabled={pending} aria-disabled={pending}>
                <Check className='mr-1 h-4 w-4' /> Mark as Delivered
            </Button>
            <Button size="sm" variant="destructive" type="submit" name="status" value="Cancelled" disabled={pending} aria-disabled={pending}>
                <X className='mr-1 h-4 w-4' /> Cancel
            </Button>
        </div>
    )
}

export function UpdateOrderStatusForm({ orderId }: { orderId: string}) {

    const action = async (formData: FormData) => {
        const status = formData.get('status');
        if (status === 'Delivered' || status === 'Cancelled') {
            await updateOrderStatusAction(orderId, status);
        }
    }

    return (
        <form action={action}>
            <FormButtons />
        </form>
    )
}
