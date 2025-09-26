import { useCart, CartItem } from "@/lib/cart-context";
import { menuData } from "@/data/menuData";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Cart = () => {
  const { cart, updateQuantity, removeFromCart, getTotal, clearCart } = useCart();

  const calculateTotal = () => {
    return cart.reduce((total, item) => {
      const menuItem = Object.values(menuData).flat().find(m => m.id === item.itemId);
      if (menuItem) {
        const price = menuItem.variants[item.variantIndex]?.price || 0;
        return total + price * item.quantity;
      }
      return total;
    }, 0);
  };

  const total = calculateTotal();

  const getItemDetails = (item: CartItem) => {
    const menuItem = Object.values(menuData).flat().find(m => m.id === item.itemId);
    if (menuItem) {
      return {
        name: menuItem.name,
        variant: menuItem.variants[item.variantIndex],
        image: menuItem.image,
      };
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="max-w-4xl mx-auto p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Your Cart</h1>

        {cart.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <p className="text-gray-600 mb-4">Your cart is empty</p>
              <Button asChild>
                <a href="/">Continue Shopping</a>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {cart.map((item, index) => {
                    const details = getItemDetails(item);
                    if (!details) return null;

                    return (
                      <div key={`${item.itemId}-${item.variantIndex}`} className="flex items-center gap-4">
                        {details.image && (
                          <img
                            src={details.image}
                            alt={details.name}
                            className="w-16 h-16 object-cover rounded-lg"
                          />
                        )}
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">{details.name}</h3>
                          <p className="text-sm text-gray-600">{details.variant.size}</p>
                          <p className="text-lg font-bold text-gray-900">
                            £{details.variant.price.toFixed(2)}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => updateQuantity(item.itemId, item.variantIndex, item.quantity - 1)}
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="w-8 text-center">{item.quantity}</span>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => updateQuantity(item.itemId, item.variantIndex, item.quantity + 1)}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-gray-900">
                            £{(details.variant.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFromCart(item.itemId, item.variantIndex)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>£{total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery</span>
                    <span>£2.99</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>£{(total + 2.99).toFixed(2)}</span>
                  </div>
                </div>
                <div className="mt-6 space-y-3">
                  <Button className="w-full" size="lg" asChild>
                    <Link to="/checkout">Proceed to Checkout</Link>
                  </Button>
                  <Button variant="outline" className="w-full" onClick={clearCart}>
                    Clear Cart
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default Cart;