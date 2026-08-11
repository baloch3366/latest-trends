'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';

import { signInWithCredential } from '../../actions/auth-action';
import { signInSchema, ISignIn } from '@/types/schema/validators';

import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import Link from 'next/link';
import { useCartStore } from '@/hooks/use-cart-store';
import { useSession } from 'next-auth/react';

const defaultValues: ISignIn = {
  email: process.env.NODE_ENV === 'development' ? 'khalil343@gmail.com' : '',
  password: process.env.NODE_ENV === 'development' ? '123456' : '',
};

export default function SignInForm() {
  const router = useRouter();
  const { update } = useSession();
  const searchParams = useSearchParams();

  const callbackUrl = searchParams.get('callbackUrl') || '/';

  const { fetchCart } = useCartStore(); // ✅ get fetchCart
  const form = useForm<ISignIn>({
    resolver: zodResolver(signInSchema),
    defaultValues,
  });

  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = form;

  const onSubmit = async (data: ISignIn) => {
    const result = await signInWithCredential(data);
    if (!result.success) {
      toast.error(result.error || 'Invalid credentials');
      return;
    }
    await fetchCart();
    await update(); // refresh session on client

    toast.success('Logged in successfully!');
    router.push(callbackUrl);
  };

  return (
    <Form {...form}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="Enter your email" type="email" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input type="password" placeholder="Enter your password" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={isSubmitting} className="w-full">
          {isSubmitting ? 'Signing in...' : 'Sign In'}
        </Button>
        <Separator />
        <div className="text-sm text-center">
          Don&apos;t have an account?{' '}
          <Link href="/sign-up" className="text-primary hover:underline">
            Sign Up
          </Link>
        </div>
      </form>
    </Form>
  );
}
