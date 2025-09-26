import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Clock, MapPin, Phone, CheckCircle, Package, Truck, Home } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface OrderStatus {
  id: string;
  status: 'confirmed' | 'preparing' | 'out-for-delivery' | 'delivered';
  customerName: string;
  customerPhone: string;
  address: string;
  franchise: string;
  items: Array<{
    id: string;
    name: string;
    quantity: number;
    price: number;
    options?: string[];
  }>;
  total: number;
  orderTime: string;
  estimatedDelivery: string;
  timeline: Array<{
    status: string;
    time: string;
    description: string;
    completed: boolean;
  }>;
  deliveryType: 'delivery' | 'pickup';
  paymentMethod: string;
  notes?: string;
}

const OrderStatus: React.FC = () => {
  const [order, setOrder] = useState<OrderStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const { toast } = useToast();

  // Mock order data - in real app, this would be fetched based on order ID from URL params
  useEffect(() => {
    const fetchOrderStatus = () => {
      setLoading(true);
      // Simulate API call
      setTimeout(() => {
        const mockOrder: OrderStatus = {
          id: 'ORD-2025-001',
          status: 'preparing',
          customerName: 'John Smith',
          customerPhone: '+44 7123 456789',
          address: '123 High Street, Newcastle Upon Tyne, NE1 7RU',
          franchise: 'Dixy Chicken - Westmorland Rd',
          items: [
            {
              id: '1',
              name: 'Chicken Wings',
              quantity: 1,
              price: 12.99,
              options: ['8 pieces', 'Hot sauce', 'Extra celery']
            },
            {
              id: '2',
              name: 'Margherita Pizza',
              quantity: 1,
              price: 14.99,
              options: ['12 inch', 'Extra cheese']
            },
            {
              id: '3',
              name: 'Coca-Cola',
              quantity: 2,
              price: 2.99
            }
          ],
          total: 33.96,
          orderTime: '2025-09-26T14:30:00Z',
          estimatedDelivery: '2025-09-26T15:15:00Z',
          timeline: [
            {
              status: 'confirmed',
              time: '14:30',
              description: 'Order confirmed and payment received',
              completed: true
            },
            {
              status: 'preparing',
              time: '14:35',
              description: 'Kitchen started preparing your order',
              completed: true
            },
            {
              status: 'ready',
              time: '15:00',
              description: 'Order ready for delivery',
              completed: false
            },
            {
              status: 'out-for-delivery',
              time: '15:05',
              description: 'Driver collected order and heading to you',
              completed: false
            },
            {
              status: 'delivered',
              time: '15:15',
              description: 'Order delivered successfully',
              completed: false
            }
          ],
          deliveryType: 'delivery',
          paymentMethod: 'Credit Card ending in ****4532',
          notes: 'Please ring doorbell. Leave with neighbor if not home.'
        };

        setOrder(mockOrder);
        setLoading(false);
      }, 1500);
    };

    fetchOrderStatus();
  }, []);

  // Simulate real-time status updates
  useEffect(() => {
    if (!order) return;

    const interval = setInterval(() => {
      // Mock status progression
      const statusOrder = ['confirmed', 'preparing', 'out-for-delivery', 'delivered'];
      const currentIndex = statusOrder.indexOf(order.status);
      
      if (currentIndex < statusOrder.length - 1) {
        const nextStatus = statusOrder[currentIndex + 1] as OrderStatus['status'];
        
        // Simulate random status updates (20% chance every 10 seconds)
        if (Math.random() < 0.2) {
          setOrder(prev => {
            if (!prev) return prev;
            
            const updatedTimeline = prev.timeline.map(item => {
              if (item.status === nextStatus) {
                return { ...item, completed: true, time: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }) };
              }
              return item;
            });

            const newOrder = {
              ...prev,
              status: nextStatus,
              timeline: updatedTimeline
            };

            toast({
              title: "Order Status Updated",
              description: `Your order is now ${nextStatus.replace('-', ' ')}`
            });

            return newOrder;
          });
        }
      }
    }, 10000); // Check every 10 seconds

    return () => clearInterval(interval);
  }, [order, toast]);

  // Calculate progress based on completed timeline items
  useEffect(() => {
    if (order) {
      const completedItems = order.timeline.filter(item => item.completed).length;
      const totalItems = order.timeline.length;
      setProgress((completedItems / totalItems) * 100);
    }
  }, [order]);

  const getStatusIcon = (status: string, completed: boolean) => {
    const iconClass = completed ? 'text-green-600' : 'text-gray-400';
    
    switch (status) {
      case 'confirmed':
        return <CheckCircle className={`h-5 w-5 ${iconClass}`} />;
      case 'preparing':
        return <Package className={`h-5 w-5 ${iconClass}`} />;
      case 'ready':
        return <Clock className={`h-5 w-5 ${iconClass}`} />;
      case 'out-for-delivery':
        return <Truck className={`h-5 w-5 ${iconClass}`} />;
      case 'delivered':
        return <Home className={`h-5 w-5 ${iconClass}`} />;
      default:
        return <Clock className={`h-5 w-5 ${iconClass}`} />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-blue-100 text-blue-800';
      case 'preparing': return 'bg-yellow-100 text-yellow-800';
      case 'out-for-delivery': return 'bg-purple-100 text-purple-800';
      case 'delivered': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-gray-200 rounded w-1/3"></div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="h-48 bg-gray-200 rounded"></div>
              <div className="h-64 bg-gray-200 rounded"></div>
            </div>
            <div className="h-80 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Order Not Found</h2>
          <p className="text-gray-600">We couldn't find the order you're looking for.</p>
          <Button className="mt-4" onClick={() => window.history.back()}>
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Order Status</h1>
          <p className="text-gray-600 mt-1">Order #{order.id}</p>
        </div>
        <Badge className={getStatusColor(order.status)}>
          {order.status.replace('-', ' ').toUpperCase()}
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Progress Section */}
          <Card>
            <CardHeader>
              <CardTitle>Order Progress</CardTitle>
              <CardDescription>
                Ordered at {new Date(order.orderTime).toLocaleTimeString('en-GB', { 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })} • Estimated delivery: {new Date(order.estimatedDelivery).toLocaleTimeString('en-GB', { 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Progress value={progress} className="w-full" />
                
                <div className="space-y-4">
                  {order.timeline.map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="flex-shrink-0 mt-1">
                        {getStatusIcon(item.status, item.completed)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <p className={`font-medium ${item.completed ? 'text-gray-900' : 'text-gray-500'}`}>
                            {item.description}
                          </p>
                          {item.completed && (
                            <span className="text-sm text-gray-500">{item.time}</span>
                          )}
                        </div>
                        {!item.completed && order.status === item.status && (
                          <p className="text-sm text-blue-600 mt-1">Currently in progress...</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Order Items */}
          <Card>
            <CardHeader>
              <CardTitle>Order Items</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {order.items.map((item, index) => (
                  <div key={index} className="flex justify-between items-start">
                    <div className="flex-1">
                      <p className="font-medium">{item.name}</p>
                      {item.options && (
                        <p className="text-sm text-gray-600 mt-1">
                          {item.options.join(', ')}
                        </p>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="font-medium">
                        {item.quantity}x £{item.price.toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
                
                <Separator />
                
                <div className="flex justify-between items-center font-bold text-lg">
                  <span>Total</span>
                  <span>£{order.total.toFixed(2)}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Delivery Information */}
          <Card>
            <CardHeader>
              <CardTitle>Delivery Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <Home className="h-4 w-4 text-gray-500" />
                <span className="font-medium">
                  {order.deliveryType === 'delivery' ? 'Delivery' : 'Pickup'}
                </span>
              </div>
              
              <div className="flex items-start gap-2 text-sm">
                <MapPin className="h-4 w-4 text-gray-500 mt-0.5" />
                <div>
                  <p className="font-medium">{order.customerName}</p>
                  <p className="text-gray-600">{order.address}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 text-gray-500" />
                <span className="text-gray-600">{order.customerPhone}</span>
              </div>
              
              {order.notes && (
                <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-700">
                    <span className="font-medium">Special instructions:</span><br />
                    {order.notes}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Restaurant Information */}
          <Card>
            <CardHeader>
              <CardTitle>Restaurant</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="font-medium">{order.franchise}</p>
              <p className="text-sm text-gray-600">Payment: {order.paymentMethod}</p>
              
              <div className="pt-3 space-y-2">
                <Button variant="outline" size="sm" className="w-full">
                  Contact Restaurant
                </Button>
                <Button variant="outline" size="sm" className="w-full">
                  Track Driver
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Help Section */}
          <Card>
            <CardHeader>
              <CardTitle>Need Help?</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Button variant="ghost" size="sm" className="w-full justify-start">
                  Report an Issue
                </Button>
                <Button variant="ghost" size="sm" className="w-full justify-start">
                  Contact Support
                </Button>
                <Button variant="ghost" size="sm" className="w-full justify-start">
                  Rate Your Order
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default OrderStatus;