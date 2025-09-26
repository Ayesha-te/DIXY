import React from 'react';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ShoppingCart, Plus, Minus, Trash2, MapPin, Clock } from 'lucide-react';
import { useCart } from '@/lib/cart-context';
import { useFranchise } from '@/lib/franchise-context';
import { Link } from 'react-router-dom';

interface CartDrawerProps {
  children: React.ReactNode;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ children }) => {
  const { 
    items, 
    addItem, 
    removeItem, 
    updateQuantity, 
    clearCart, 
    getTotalPrice,
    getItemCount
  } = useCart();
  
  const { selectedFranchise } = useFranchise();
  
  const itemCount = getItemCount();
  const subtotal = getTotalPrice();
  const deliveryFee = selectedFranchise?.deliveryFee || 2.99;
  const serviceCharge = subtotal * 0.05; // 5% service charge
  const total = subtotal + deliveryFee + serviceCharge;

  const formatCurrency = (amount: number) => `£${amount.toFixed(2)}`;

  if (itemCount === 0) {
    return (
      <Sheet>
        <SheetTrigger asChild>
          {children}
        </SheetTrigger>
        <SheetContent className="w-full sm:max-w-md">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5" />
              Your Cart
            </SheetTitle>
          </SheetHeader>
          
          <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
            <ShoppingCart className="h-16 w-16 text-gray-300" />
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Your cart is empty</h3>
              <p className="text-gray-500 mb-6">Add some delicious items to get started!</p>
              <Button asChild>
                <Link to="/">
                  Browse Menu
                </Link>
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <Sheet>
      <SheetTrigger asChild>
        {children}
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-md flex flex-col">
        <SheetHeader>
          <SheetTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5" />
              Your Cart
            </div>
            <Badge variant="secondary">{itemCount} items</Badge>
          </SheetTitle>
          <SheetDescription>
            {selectedFranchise ? (
              <div className="flex items-center gap-2 text-sm text-green-700">
                <MapPin className="h-4 w-4" />
                <span>{selectedFranchise.name}</span>
              </div>
            ) : (
              <div className="text-sm text-amber-600">
                Please select a franchise location
              </div>
            )}
          </SheetDescription>
        </SheetHeader>

        {selectedFranchise && subtotal < selectedFranchise.minimumOrder && (
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 mb-4">
            <p className="text-sm text-amber-800">
              Minimum order {formatCurrency(selectedFranchise.minimumOrder)}. 
              Add {formatCurrency(selectedFranchise.minimumOrder - subtotal)} more to checkout.
            </p>
          </div>
        )}

        <ScrollArea className="flex-1 -mx-6 px-6">
          <div className="space-y-4">
            {items.map((item) => (
              <div key={`${item.id}-${JSON.stringify(item.selectedOptions)}`} className="space-y-2">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h4 className="font-medium text-sm">{item.name}</h4>
                    {item.selectedOptions && Object.keys(item.selectedOptions).length > 0 && (
                      <div className="text-xs text-gray-600 mt-1">
                        {Object.entries(item.selectedOptions).map(([key, value]) => (
                          <div key={key}>{key}: {String(value)}</div>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-sm">{formatCurrency(item.price * item.quantity)}</p>
                    <p className="text-xs text-gray-500">{formatCurrency(item.price)} each</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => updateQuantity(item.id, item.quantity - 1, item.selectedOptions)}
                      disabled={item.quantity <= 1}
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="w-8 text-center text-sm">{item.quantity}</span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => updateQuantity(item.id, item.quantity + 1, item.selectedOptions)}
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeItem(item.id, item.selectedOptions)}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                
                <Separator />
              </div>
            ))}
          </div>
        </ScrollArea>

        <div className="space-y-4 pt-4 border-t">
          {/* Order Summary */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Service Charge (5%)</span>
              <span>{formatCurrency(serviceCharge)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Delivery Fee</span>
              <span>{formatCurrency(deliveryFee)}</span>
            </div>
            <Separator />
            <div className="flex justify-between font-medium">
              <span>Total</span>
              <span>{formatCurrency(total)}</span>
            </div>
          </div>

          {/* Delivery Info */}
          {selectedFranchise && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-3">
              <div className="flex items-center gap-2 text-sm text-green-800">
                <Clock className="h-4 w-4" />
                <span>Est. delivery: {selectedFranchise.estimatedDeliveryTime}</span>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="space-y-2">
            <Button 
              asChild 
              className="w-full" 
              disabled={!selectedFranchise || (selectedFranchise && subtotal < selectedFranchise.minimumOrder)}
            >
              <Link to="/checkout">
                Checkout {formatCurrency(total)}
              </Link>
            </Button>
            <Button 
              variant="outline" 
              onClick={clearCart} 
              className="w-full text-red-600 hover:text-red-700"
            >
              Clear Cart
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default CartDrawer;