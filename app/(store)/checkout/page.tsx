import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { getCart } from "@/app/actions/cart-actions";

import CheckoutForm from "./checkout-form";
import { CartItem } from "@/types";
import Image from "next/image";


export default async function CheckoutPage() {
  const session = await auth();

  if (!session) {
    redirect("/login?callbackUrl=/checkout");
  }


  const cart = await getCart();

  if (!cart || cart.items.length === 0) {
    redirect("/cart");
  }


  const itemsPrice = Math.round(cart.totalPrice * 100) / 100;
  const taxPrice = Math.round(itemsPrice * 0.1 * 100) / 100;
  const shippingPrice = itemsPrice > 100 ? 0 : 10;
  const totalPrice = Math.round((itemsPrice + taxPrice + shippingPrice) * 100) / 100;

  const cartItems = cart.items as CartItem[];


  return (
    <div className="min-h-screen bg-gray-50 py-10">

      <div className="container mx-auto px-4">

        <h1 className="text-4xl font-bold text-center mb-8">
          Checkout
        </h1>


        <div className="grid md:grid-cols-2 gap-8">


          <CheckoutForm
            cartItems={cartItems}
            itemsPrice={itemsPrice}
            taxPrice={taxPrice}
            shippingPrice={shippingPrice}
            totalPrice={totalPrice}
          />



          <div className="bg-white rounded-xl shadow p-6">

            <h2 className="text-xl font-bold mb-5">
              Order Summary
            </h2>


            {cartItems.map((item)=>(
              <div
                key={item.variantId}
                className="flex gap-4 mb-4 border-b pb-4"
              >

                <div className="relative w-16 h-16">

                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover rounded"
                  />

                </div>


                <div>
                  <p className="font-semibold">
                    {item.name}
                  </p>

                  <p>
                    Qty: {item.quantity}
                  </p>

                </div>


                <p className="ml-auto font-bold">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>


              </div>
            ))}


            <div className="space-y-2 border-t pt-4">

              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${itemsPrice.toFixed(2)}</span>
              </div>


              <div className="flex justify-between">
                <span>Tax</span>
                <span>${taxPrice.toFixed(2)}</span>
              </div>


              <div className="flex justify-between">
                <span>Shipping</span>
                <span>${shippingPrice.toFixed(2)}</span>
              </div>


              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>


            </div>


          </div>


        </div>

      </div>

    </div>
  );
}