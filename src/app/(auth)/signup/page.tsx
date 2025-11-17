'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useFormStatus } from 'react-dom';
import React from 'react';
import { signupAction } from '@/lib/actions';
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
      {pending ? 'Creating Account...' : 'Create Account'}
    </Button>
  );
}

export default function SignupPage() {
  const { signup } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const initialState: FormState = { message: '', success: false };
  const [state, dispatch] = React.useActionState(signupAction, initialState);

  useEffect(() => {
    if (state.success) {
      toast({
        title: 'Account Created!',
        description: 'Welcome to Jal Jeevan.',
      });
      signup(state.role).then(() => {
        router.push('/home');
      });
    } else if (state.message && !state.success) {
       toast({
        variant: 'destructive',
        title: 'Signup Failed',
        description: 'Please check the form and try again.',
      });
    }
  }, [state, signup, router, toast]);

  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="items-center text-center">
        <Logo className="h-12 w-12 text-accent mb-2" />
        <CardTitle className="text-2xl font-headline">Create an Account</CardTitle>
        <CardDescription>Enter your details to get started</CardDescription>
      </CardHeader>
      <form action={dispatch}>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" name="name" placeholder="John Doe" required />
            {state.errors?.name && <p className="text-xs text-destructive">{state.errors.name}</p>}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" placeholder="m@example.com" required />
            {state.errors?.email && <p className="text-xs text-destructive">{state.errors.email}</p>}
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
          <div className="grid gap-2">
            <Label htmlFor="address">Delivery Address</Label>
            <Input id="address" name="address" placeholder="123 Water St, Fluid City" required />
            {state.errors?.address && <p className="text-xs text-destructive">{state.errors.address}</p>}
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
