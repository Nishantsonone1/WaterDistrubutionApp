'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useFormStatus } from 'react-dom';
import React from 'react';
import { loginAction, type FormState } from '@/lib/actions';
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
import { Separator } from '@/components/ui/separator';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending} aria-disabled={pending}>
      {pending ? 'Signing In...' : 'Sign In'}
    </Button>
  );
}

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const initialState: FormState = { message: '', success: false };
  const [state, dispatch] = React.useActionState(loginAction, initialState);

  useEffect(() => {
    if (state.success) {
      toast({
        title: 'Login Successful',
        description: 'Welcome back!',
      });
      login(state.role).then(() => {
         if (state.role === 'vendor') {
           router.push('/vendor/dashboard');
         } else {
           router.push('/home');
         }
      });
    } else if (state.message && !state.success) {
       toast({
        variant: 'destructive',
        title: 'Login Failed',
        description: state.message,
      });
    }
  }, [state, login, router, toast]);

  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="items-center text-center">
        <Logo className="h-12 w-12 text-accent mb-2" />
        <CardTitle className="text-2xl font-headline">Jal Jeevan</CardTitle>
        <CardDescription>Enter your credentials to access your account</CardDescription>
      </CardHeader>
      <form action={dispatch}>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" placeholder="m@example.com" required defaultValue="vendor@gangajal.com" />
            {state.errors?.email && <p className="text-xs text-destructive">{state.errors.email}</p>}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" name="password" type="password" required defaultValue="password" />
            {state.errors?.password && <p className="text-xs text-destructive">{state.errors.password}</p>}
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <SubmitButton />
          <div className="text-center text-sm">
            Don&apos;t have an account?{' '}
            <Link href="/signup" className="underline text-accent">
              Sign up
            </Link>
          </div>
        </CardFooter>
      </form>
       <div className="relative my-4">
          <Separator />
          <p className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-card px-2 text-xs text-muted-foreground">OR</p>
       </div>

        <div className="p-6 pt-0 text-center text-sm">
            Are you a vendor?{' '}
            <Link href="/vendor-signup" className="underline text-accent font-semibold">
              Register your business
            </Link>
        </div>
    </Card>
  );
}
