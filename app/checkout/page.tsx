'use client';

import { useCartStore } from '@/lib/cart-store';
import { formatPrice } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getTotal, clearCart } = useCartStore();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    phone: '',
  });

  const subtotal = getTotal();
  const tax = subtotal * 0.1;
  const shipping = subtotal > 100 ? 0 : 15;
  const total = subtotal + tax + shipping;

  if (items.length === 0) {
    router.push('/cart');
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else {
      // TODO: Process payment
      clearCart();
      router.push('/order-confirmation');
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Cart', href: '/cart' },
            { label: 'Checkout' },
          ]}
          className="mb-8"
        />

        <h1 className="font-playfair text-4xl text-charcoal mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            {/* Progress Steps */}
            <div className="flex items-center mb-8">
              <div className={`flex items-center ${step >= 1 ? 'text-rosegold' : 'text-charcoal/30'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 1 ? 'bg-rosegold text-white' : 'bg-charcoal/10'}`}>
                  1
                </div>
                <span className="ml-2 font-medium">Shipping</span>
              </div>
              <div className={`flex-1 h-0.5 mx-4 ${step >= 2 ? 'bg-rosegold' : 'bg-charcoal/10'}`} />
              <div className={`flex items-center ${step >= 2 ? 'text-rosegold' : 'text-charcoal/30'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 2 ? 'bg-rosegold text-white' : 'bg-charcoal/10'}`}>
                  2
                </div>
                <span className="ml-2 font-medium">Payment</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {step === 1 && (
                <>
                  <div className="bg-cream p-6 rounded-lg">
                    <h2 className="font-semibold text-xl text-charcoal mb-6">
                      Shipping Information
                    </h2>

                    <div className="space-y-4">
                      <Input
                        label="Email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                      />

                      <div className="grid grid-cols-2 gap-4">
                        <Input
                          label="First Name"
                          value={formData.firstName}
                          onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                          required
                        />
                        <Input
                          label="Last Name"
                          value={formData.lastName}
                          onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                          required
                        />
                      </div>

                      <Input
                        label="Address"
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        required
                      />

                      <div className="grid grid-cols-3 gap-4">
                        <Input
                          label="City"
                          value={formData.city}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                          required
                        />
                        <Input
                          label="State"
                          value={formData.state}
                          onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                          required
                        />
                        <Input
                          label="ZIP Code"
                          value={formData.zip}
                          onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                          required
                        />
                      </div>

                      <Input
                        label="Phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <Button type="button" variant="ghost" onClick={() => router.push('/cart')}>
                      Back to Cart
                    </Button>
                    <Button type="submit" variant="primary">
                      Continue to Payment
                    </Button>
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <div className="bg-cream p-6 rounded-lg">
                    <h2 className="font-semibold text-xl text-charcoal mb-6">
                      Payment Information
                    </h2>

                    <div className="space-y-4">
                      <Input
                        label="Card Number"
                        placeholder="1234 5678 9012 3456"
                        required
                      />

                      <div className="grid grid-cols-2 gap-4">
                        <Input
                          label="Expiry Date"
                          placeholder="MM/YY"
                          required
                        />
                        <Input
                          label="CVV"
                          placeholder="123"
                          required
                        />
                      </div>

                      <Input
                        label="Cardholder Name"
                        required
                      />
                    </div>

                    <div className="mt-6 p-4 bg-white rounded border border-charcoal/10">
                      <p className="text-sm text-charcoal/70">
                        <strong>Note:</strong> This is a demo checkout. No actual payment will be processed.
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <Button type="button" variant="ghost" onClick={() => setStep(1)}>
                      Back to Shipping
                    </Button>
                    <Button type="submit" variant="primary">
                      Place Order
                    </Button>
                  </div>
                </>
              )}
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-cream p-6 rounded-lg sticky top-24">
              <h2 className="font-semibold text-xl text-charcoal mb-6">
                Order Summary
              </h2>

              <div className="space-y-4 mb-6">
                {items.map((item) => (
                  <div key={item.product.id} className="flex gap-3">
                    <div className="text-sm">
                      <p className="font-medium text-charcoal">{item.product.name}</p>
                      <p className="text-charcoal/60">Qty: {item.quantity}</p>
                    </div>
                    <div className="ml-auto text-sm font-medium text-charcoal">
                      {formatPrice(item.product.price * item.quantity)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-charcoal/10 pt-4 space-y-3 mb-6">
                <div className="flex justify-between text-charcoal/70">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-charcoal/70">
                  <span>Tax</span>
                  <span>{formatPrice(tax)}</span>
                </div>
                <div className="flex justify-between text-charcoal/70">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span>
                </div>
              </div>

              <div className="border-t border-charcoal/10 pt-4">
                <div className="flex justify-between text-lg font-semibold text-charcoal">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
