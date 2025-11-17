'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useFormStatus } from 'react-dom';
import React from 'react';
import { vendorSignupAction } from '@/lib/actions';
import { useAuth } from '@/components/auth-provider';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Logo } from '@/components/logo';
import { useToast } from '@/hooks/use-toast';
import type { FormState } from '@/lib/actions';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending} aria-disabled={pending}>
      {pending ? 'Creating Account...' : 'Create Vendor Account'}
    </Button>
  );
}

export default function VendorSignupPage() {
  const { signup } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const initialState: FormState = { message: '', success: false };
  const [state, dispatch] = React.useActionState(vendorSignupAction, initialState);

  useEffect(() => {
    if (state.success) {
      toast({
        title: 'Vendor Account Created!',
        description: 'Welcome to Jal Jeevan.',
      });
      // For now, we'll just log them in as a regular user.
      // In a real app, you'd have a separate vendor dashboard.
      signup().then(() => {
        router.push('/home');
      });
    } else if (state.message && state.errors) {
       toast({
        variant: 'destructive',
        title: 'Signup Failed',
        description: 'Please check the form and try again.',
      });
    }
  }, [state, signup, router, toast]);

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="items-center text-center">
        <Logo className="h-12 w-12 text-accent mb-2" />
        <CardTitle className="text-2xl font-headline">Vendor Registration</CardTitle>
        <CardDescription>List your water delivery service on Jal Jeevan</CardDescription>
      </CardHeader>
      <form action={dispatch}>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="grid gap-2 md:col-span-2">
            <Label htmlFor="name">Shop Name</Label>
            <Input id="name" name="name" placeholder="e.g., Aqua Pure Water Supply" required />
            {state.errors?.name && <p className="text-xs text-destructive">{state.errors.name}</p>}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" placeholder="vendor@example.com" required />
            {state.errors?.email && <p className="text-xs text-destructive">{state.errors.email}</p>}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="contact">Contact Number</Label>
            <Input id="contact" name="contact" placeholder="9876543210" required />
            {state.errors?.contact && <p className="text-xs text-destructive">{state.errors.contact}</p>}
          </div>
           <div className="grid gap-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" name="password" type="password" required />
             {state.errors?.password && <p className="text-xs text-destructive">{state.errors.password}</p>}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="confirmPassword">Confirm Password</Label>
            <Input id="confirmPassword" name="confirmPassword" type="password" required />
            {state.errors?.confirmPassword && <p className="text-xs text-destructive">{state.errors.confirmPassword}</p>}
          </div>
           <div className="grid gap-2 md:col-span-2">
            <Label htmlFor="address">Shop Address</Label>
            <Input id="address" name="address" placeholder="10, Industrial Area, Near Metro Station" required />
            {state.errors?.address && <p className="text-xs text-destructive">{state.errors.address}</p>}
          </div>
           <div className="grid gap-2">
            <Label htmlFor="price_per_can">Price per Can (₹)</Label>
            <Input id="price_per_can" name="price_per_can" type="number" placeholder="25" required />
            {state.errors?.price_per_can && <p className="text-xs text-destructive">{state.errors.price_per_can}</p>}
          </div>
           <div className="grid gap-2">
            <Label htmlFor="delivery_time_estimate">Avg. Delivery Time</Label>
            <Input id="delivery_time_estimate" name="delivery_time_estimate" placeholder="e.g., 30-45 mins" required />
            {state.errors?.delivery_time_estimate && <p className="text-xs text-destructive">{state.errors.delivery_time_estimate}</p>}
          </div>

        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <SubmitButton />
          <div className="text-center text-sm">
            Already have an account?{' '}
            <Link href="/login" className="underline text-accent">
              Sign In
            </Link>
          </div>
        </CardFooter>
      </form>
    </Card>
  );
}
