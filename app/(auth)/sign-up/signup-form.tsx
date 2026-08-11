'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

import { registerUser } from '../../actions/auth-action';
import { signUpSchema, ISignUp } from '@/types/schema/validators';

import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import Link from 'next/link';
import { useCartStore } from '@/hooks/use-cart-store';

const defaultValues: ISignUp = {
  name: process.env.NODE_ENV === 'development' ? 'Khalil Ahmad' : '',
  email: process.env.NODE_ENV === 'development' ? 'khalil343@gmail.com' : '',
  password: process.env.NODE_ENV === 'development' ? '123456' : '',
  confirmPassword: process.env.NODE_ENV === 'development' ? '123456' : '',
};

export default function SignUpForm() {
  const router = useRouter();
  const { fetchCart } = useCartStore();
  const [shouldRedirect, setShouldRedirect] = useState(false);
  const form = useForm<ISignUp>({
    resolver: zodResolver(signUpSchema),
    defaultValues,
  });

  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = form;

  // ✅ Perform hard redirect after success
  useEffect(() => {
    if (shouldRedirect) {
      window.location.href = '/';
    }
  }, [shouldRedirect]);

  const onSubmit = async (data: ISignUp) => {
    const result = await registerUser(data);
    if (!result.success) {
      toast.error(result.error);
      return;
    }

    if (result.autoLoggedIn) {
      await fetchCart(); // ✅ load server cart immediately
      toast.success('Account created! Welcome!');
      setShouldRedirect(true); // triggers the effect
    } else {
      toast.success('Account created! Please sign in.');
      router.push('/sign-in');
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Name */}
        <FormField
          control={control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input placeholder="Enter your name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        {/* Email */}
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
        {/* Password */}
        <FormField
          control={control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input type="password" placeholder="Create a password" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        {/* Confirm Password */}
        <FormField
          control={control}
          name="confirmPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Confirm Password</FormLabel>
              <FormControl>
                <Input type="password" placeholder="Confirm your password" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={isSubmitting} className="w-full">
          {isSubmitting ? 'Creating account...' : 'Sign Up'}
        </Button>
        <Separator />
        <div className="text-sm text-center">
          Already have an account?{' '}
          <Link href="/sign-in" className="text-primary hover:underline">
            Sign In
          </Link>
        </div>
      </form>
    </Form>
  );
}
