import { useState } from "react";
import { useCart } from "@/lib/cart-context";
import { menuData } from "@/data/menuData";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { CreditCard, Truck, Clock, MapPin } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Checkout = () => {
  const { cart, clearCart } = useCart();
  const [deliveryMethod, setDeliveryMethod] = useState("delivery");
  const [riderOption, setRiderOption] = useState("own");
  const [paymentMethod, setPaymentMethod] = useState("card");

  const calculateTotal = () => {
    const subtotal = cart.reduce((total, item) => {
      const menuItem = Object.values(menuData).flat().find(m => m.id === item.itemId);
      if (menuItem) {
        const price = menuItem.variants[item.variantIndex]?.price || 0;
        return total + price * item.quantity;
      }
      return total;
    }, 0);
    const deliveryFee = deliveryMethod === "delivery" ? 2.99 : 0;
    return subtotal + deliveryFee;
  };

  const total = calculateTotal();

  const handlePlaceOrder = () => {
    // Simulate order placement
    alert("Order placed successfully!");
    clearCart();
    // Redirect to order confirmation or home
  };

  const riderCompanies = [
    { id: "own", name: "Dixy Chicken Delivery", fee: 2.99 },
    { id: "uber", name: "Uber Eats", fee: 3.99 },
    { id: "deliveroo", name: "Deliveroo", fee: 4.49 },
    { id: "justeat", name: "Just Eat", fee: 3.49 },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="max-w-4xl mx-auto p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Delivery Method */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Truck className="h-5 w-5" />
                  Delivery Method
                </CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup value={deliveryMethod} onValueChange={setDeliveryMethod}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="delivery" id="delivery" />
                    <Label htmlFor="delivery" className="flex items-center gap-2">
                      <Truck className="h-4 w-4" />
                      Delivery (£2.99)
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="pickup" id="pickup" />
                    <Label htmlFor="pickup" className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      Collection (Free)
                    </Label>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>

            {/* Rider Options */}
            {deliveryMethod === "delivery" && (
              <Card>
                <CardHeader>
                  <CardTitle>Rider Company</CardTitle>
                </CardHeader>
                <CardContent>
                  <RadioGroup value={riderOption} onValueChange={setRiderOption}>
                    {riderCompanies.map((rider) => (
                      <div key={rider.id} className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value={rider.id} id={rider.id} />
                          <Label htmlFor={rider.id}>{rider.name}</Label>
                        </div>
                        <span className="text-sm font-medium">£{rider.fee.toFixed(2)}</span>
                      </div>
                    ))}
                  </RadioGroup>
                </CardContent>
              </Card>
            )}

            {/* Payment Method */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Payment Method
                </CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="card" id="card" />
                    <Label htmlFor="card">Credit/Debit Card</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="cash" id="cash" />
                    <Label htmlFor="cash">Cash on Delivery</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="paypal" id="paypal" />
                    <Label htmlFor="paypal">PayPal</Label>
                  </div>
                </RadioGroup>

                {paymentMethod === "card" && (
                  <div className="mt-4 space-y-3">
                    <Input placeholder="Card Number" />
                    <div className="grid grid-cols-2 gap-3">
                      <Input placeholder="MM/YY" />
                      <Input placeholder="CVV" />
                    </div>
                    <Input placeholder="Cardholder Name" />
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Delivery Address */}
            {deliveryMethod === "delivery" && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    Delivery Address
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Input placeholder="Full Name" />
                  <Input placeholder="Phone Number" />
                  <Input placeholder="Address Line 1" />
                  <Input placeholder="Address Line 2 (optional)" />
                  <div className="grid grid-cols-2 gap-3">
                    <Input placeholder="City" />
                    <Input placeholder="Postcode" />
                  </div>
                  <Input placeholder="Delivery Instructions (optional)" />
                </CardContent>
              </Card>
            )}
          </div>

          {/* Order Summary */}
          <div>
            <Card className="sticky top-6">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {cart.map((item, index) => {
                    const menuItem = Object.values(menuData).flat().find(m => m.id === item.itemId);
                    if (!menuItem) return null;
                    const variant = menuItem.variants[item.variantIndex];
                    return (
                      <div key={index} className="flex justify-between text-sm">
                        <span>{item.quantity}x {menuItem.name} ({variant.size})</span>
                        <span>£{(variant.price * item.quantity).toFixed(2)}</span>
                      </div>
                    );
                  })}
                  <Separator />
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>£{(total - 2.99).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery</span>
                    <span>£2.99</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>£{total.toFixed(2)}</span>
                  </div>
                </div>
                <Button onClick={handlePlaceOrder} className="w-full mt-6" size="lg">
                  Place Order
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Checkout;