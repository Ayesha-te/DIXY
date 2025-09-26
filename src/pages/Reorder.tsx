import { useState } from "react";
import { useCart } from "@/lib/cart-context";
import { menuData } from "@/data/menuData";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Mock past orders
const mockOrders = [
  {
    id: "order1",
    date: "2024-01-15",
    items: [
      { itemId: "margherita", variantIndex: 0, quantity: 2 },
      { itemId: "veggie-burger", variantIndex: 0, quantity: 1 },
    ],
    total: 25.99,
    status: "Delivered",
  },
  {
    id: "order2",
    date: "2024-01-10",
    items: [
      { itemId: "pepperoni", variantIndex: 1, quantity: 1 },
      { itemId: "chicken-strips", variantIndex: 0, quantity: 3 },
    ],
    total: 18.50,
    status: "Delivered",
  },
];

const Reorder = () => {
  const { addToCart } = useCart();

  const handleReorder = (order: typeof mockOrders[0]) => {
    order.items.forEach(item => {
      for (let i = 0; i < item.quantity; i++) {
        addToCart(item.itemId, item.variantIndex);
      }
    });
    alert("Items added to cart!");
  };

  const getItemName = (itemId: string) => {
    const item = Object.values(menuData).flat().find(m => m.id === itemId);
    return item?.name || "Unknown Item";
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="max-w-4xl mx-auto p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Reorder</h1>

        {mockOrders.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <p className="text-gray-600 mb-4">No past orders found</p>
              <Button asChild>
                <a href="/">Start Ordering</a>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {mockOrders.map((order) => (
              <Card key={order.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Order #{order.id}</CardTitle>
                    <Badge variant="secondary">{order.status}</Badge>
                  </div>
                  <p className="text-sm text-gray-600">Ordered on {order.date}</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 mb-4">
                    {order.items.map((item, index) => (
                      <div key={index} className="flex justify-between text-sm">
                        <span>{item.quantity}x {getItemName(item.itemId)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="font-bold">Total: £{order.total.toFixed(2)}</p>
                    <Button onClick={() => handleReorder(order)}>
                      Reorder
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default Reorder;