
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';

import { createOrder } from '@/app/actions/order-actions';
import { processPayment, PaymentResult } from '@/app/actions/payment-actions';
import { checkoutSchema, CheckoutFormData } from '@/types/schema/validators';
import { useCartStore } from '@/hooks/use-cart-store';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';

import { CartItem } from '@/types';

interface CheckoutFormProps {
  cartItems: CartItem[];
  itemsPrice: number;
  taxPrice: number;
  shippingPrice: number;
  totalPrice: number;
}

export default function CheckoutForm({
  cartItems,
  itemsPrice,
  taxPrice,
  shippingPrice,
  totalPrice,
}: CheckoutFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const router = useRouter();
  const clearCart = useCartStore((state) => state.clearCart);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      paymentMethod: 'stripe',
    },
  });

  const selectedPayment = watch('paymentMethod');

  async function onSubmit(data: CheckoutFormData) {
    setIsSubmitting(true);

    try {
      // Create order
      const orderResult = await createOrder({
        shippingAddress: {
          fullName: data.fullName,
          phone: data.phone,
          address: data.address,
          city: data.city,
          postalCode: data.postalCode,
          country: data.country,
        },
        paymentMethod: data.paymentMethod,
        items: cartItems,
        itemsPrice,
        taxPrice,
        shippingPrice,
        totalPrice,
      });

      if (!orderResult.success) {
        toast.error(orderResult.message ?? 'Order creation failed');
        return;
      }

      const orderId = orderResult.orderId;

      // Order is saved — its items are a permanent snapshot now.
      // Clear the cart immediately, regardless of what happens with
      // payment afterward (success, failure, or abandonment).
      clearCart();

      // Create payment
      const paymentResult: PaymentResult = await processPayment(orderId, data.paymentMethod);

      // Redirect according to payment method
      switch (paymentResult.method) {
        case 'stripe':
          window.location.href = paymentResult.url;
          break;

        case 'paypal':
          window.location.href = paymentResult.approvalUrl;
          break;

        case 'jazzcash':
          window.location.href = paymentResult.paymentUrl;
          break;

        case 'cash_on_delivery':
          toast.success('Order placed successfully');
          router.push(`/order/${orderId}`);
          break;
      }
    } catch (error) {
      console.log(error);
      toast.error('Something went wrong');
    } finally {
      setIsSubmitting(false);
    }
  }

  const paymentMethods = [
    { value: 'stripe', label: 'Stripe 💳' },
    { value: 'paypal', label: 'PayPal 🟦' },
    { value: 'jazzcash', label: 'JazzCash 🟩' },
    { value: 'cash_on_delivery', label: 'Cash on Delivery 💵' },
  ];

  return (
    <Card>
      <CardContent className="p-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <Label>Full Name</Label>
            <Input {...register('fullName')} />
            <p className="text-red-500">{errors.fullName?.message}</p>
          </div>

          <div>
            <Label>Phone</Label>
            <Input {...register('phone')} />
            <p className="text-red-500">{errors.phone?.message}</p>
          </div>

          <div>
            <Label>Address</Label>
            <Input {...register('address')} />
          </div>

          <div>
            <Label>City</Label>
            <Input {...register('city')} />
          </div>

          <div>
            <Label>Postal Code</Label>
            <Input {...register('postalCode')} />
          </div>

          <div>
            <Label>Country</Label>
            <Input {...register('country')} />
          </div>

          <div>
            <Label>Payment Method</Label>
            <div className="flex gap-4 mt-3 flex-wrap">
              {paymentMethods.map((method) => (
                <label
                  key={method.value}
                  className={`border p-3 rounded cursor-pointer ${
                    selectedPayment === method.value ? 'border-blue-600' : ''
                  }`}
                >
                  <input type="radio" value={method.value} {...register('paymentMethod')} /> {method.label}
                </label>
              ))}
            </div>
          </div>

          <Button type="submit" disabled={isSubmitting} className="w-full">
            {isSubmitting ? 'Processing...' : `Place Order ($${totalPrice.toFixed(2)})`}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
