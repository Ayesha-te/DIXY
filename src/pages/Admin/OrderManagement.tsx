import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Search, 
  Filter, 
  Eye, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Truck, 
  Phone,
  MapPin,
  Calendar,
  DollarSign
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import AdminLayout from '@/components/AdminLayout';

interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
  options?: string[];
}

interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  address: string;
  franchise: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'out-for-delivery' | 'delivered' | 'cancelled';
  orderType: 'delivery' | 'pickup';
  paymentMethod: string;
  orderTime: string;
  estimatedDelivery: string;
  notes?: string;
  promoCode?: string;
  discount?: number;
}

const OrderManagement: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [filteredOrders, setFilteredOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [franchiseFilter, setFranchiseFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  // Mock orders data
  useEffect(() => {
    const mockOrders: Order[] = [
      {
        id: 'ORD-2025-001',
        customerName: 'John Smith',
        customerPhone: '+44 7123 456789',
        customerEmail: 'john.smith@email.com',
        address: '123 High Street, Newcastle Upon Tyne, NE1 7RU',
        franchise: 'Westmorland Rd',
        items: [
          { id: '1', name: 'Chicken Wings (8pc)', quantity: 1, price: 12.99, options: ['Hot sauce', 'Extra celery'] },
          { id: '2', name: 'Margherita Pizza (12")', quantity: 1, price: 16.99, options: ['Extra cheese'] },
          { id: '3', name: 'Coca-Cola', quantity: 2, price: 2.99 }
        ],
        subtotal: 35.96,
        deliveryFee: 2.99,
        total: 38.95,
        status: 'preparing',
        orderType: 'delivery',
        paymentMethod: 'Credit Card',
        orderTime: '2025-09-26T14:30:00Z',
        estimatedDelivery: '2025-09-26T15:15:00Z',
        notes: 'Please ring doorbell. Leave with neighbor if not home.',
        promoCode: 'SAVE10',
        discount: 3.60
      },
      {
        id: 'ORD-2025-002',
        customerName: 'Emma Wilson',
        customerPhone: '+44 7234 567890',
        customerEmail: 'emma.wilson@email.com',
        address: 'Pickup from City Center',
        franchise: 'City Center',
        items: [
          { id: '4', name: 'Veggie Burger', quantity: 2, price: 11.99 },
          { id: '5', name: 'Chips (Large)', quantity: 1, price: 3.99 }
        ],
        subtotal: 27.97,
        deliveryFee: 0,
        total: 27.97,
        status: 'ready',
        orderType: 'pickup',
        paymentMethod: 'Cash',
        orderTime: '2025-09-26T13:45:00Z',
        estimatedDelivery: '2025-09-26T14:15:00Z'
      },
      {
        id: 'ORD-2025-003',
        customerName: 'Mike Johnson',
        customerPhone: '+44 7345 678901',
        customerEmail: 'mike.j@email.com',
        address: '456 Oak Avenue, Newcastle Upon Tyne, NE8 3ST',
        franchise: 'Riverside',
        items: [
          { id: '6', name: 'Family Feast Deal', quantity: 1, price: 24.99 },
        ],
        subtotal: 24.99,
        deliveryFee: 2.49,
        total: 27.48,
        status: 'delivered',
        orderType: 'delivery',
        paymentMethod: 'Debit Card',
        orderTime: '2025-09-26T12:15:00Z',
        estimatedDelivery: '2025-09-26T13:00:00Z'
      }
    ];

    setOrders(mockOrders);
    setFilteredOrders(mockOrders);
    setLoading(false);
  }, []);

  // Filter orders
  useEffect(() => {
    let filtered = orders.filter(order => {
      const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
      const matchesFranchise = franchiseFilter === 'all' || order.franchise === franchiseFilter;
      const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           order.customerPhone.includes(searchTerm);
      
      return matchesStatus && matchesFranchise && matchesSearch;
    });

    setFilteredOrders(filtered);
  }, [orders, statusFilter, franchiseFilter, searchTerm]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-gray-100 text-gray-800';
      case 'confirmed': return 'bg-blue-100 text-blue-800';
      case 'preparing': return 'bg-yellow-100 text-yellow-800';
      case 'ready': return 'bg-green-100 text-green-800';
      case 'out-for-delivery': return 'bg-purple-100 text-purple-800';
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const updateOrderStatus = (orderId: string, newStatus: Order['status']) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
    
    toast({
      title: "Order Updated",
      description: `Order ${orderId} status changed to ${newStatus}`
    });
  };

  const formatCurrency = (amount: number) => `£${amount.toFixed(2)}`;

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="h-4 w-4" />;
      case 'confirmed': return <CheckCircle className="h-4 w-4" />;
      case 'preparing': return <Clock className="h-4 w-4" />;
      case 'ready': return <CheckCircle className="h-4 w-4" />;
      case 'out-for-delivery': return <Truck className="h-4 w-4" />;
      case 'delivered': return <CheckCircle className="h-4 w-4" />;
      case 'cancelled': return <XCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="max-w-7xl mx-auto px-6">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-200 rounded w-1/4"></div>
            <div className="grid grid-cols-1 gap-6">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-32 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto px-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Order Management</h1>
            <p className="text-gray-600 mt-1">Monitor and manage all customer orders</p>
          </div>
          
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="bg-blue-100 text-blue-800">
              {filteredOrders.length} orders
            </Badge>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 bg-white p-4 rounded-lg shadow-sm">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search by order ID, customer name, or phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="confirmed">Confirmed</SelectItem>
              <SelectItem value="preparing">Preparing</SelectItem>
              <SelectItem value="ready">Ready</SelectItem>
              <SelectItem value="out-for-delivery">Out for Delivery</SelectItem>
              <SelectItem value="delivered">Delivered</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>

          <Select value={franchiseFilter} onValueChange={setFranchiseFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Filter by franchise" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Locations</SelectItem>
              <SelectItem value="Westmorland Rd">Westmorland Rd</SelectItem>
              <SelectItem value="City Center">City Center</SelectItem>
              <SelectItem value="Riverside">Riverside</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Orders List */}
        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <Card key={order.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <CardTitle className="text-lg">{order.id}</CardTitle>
                      <Badge className={getStatusColor(order.status)}>
                        {getStatusIcon(order.status)}
                        <span className="ml-1 capitalize">{order.status.replace('-', ' ')}</span>
                      </Badge>
                      <Badge variant="outline">
                        {order.orderType === 'delivery' ? <Truck className="h-3 w-3 mr-1" /> : <MapPin className="h-3 w-3 mr-1" />}
                        {order.orderType}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{order.customerName}</span>
                        <span>•</span>
                        <span>{order.customerPhone}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>{new Date(order.orderTime).toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span>{order.franchise}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-4 w-4" />
                        <span className="font-medium">{formatCurrency(order.total)}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm" onClick={() => setSelectedOrder(order)}>
                          <Eye className="h-4 w-4 mr-1" />
                          View Details
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle>Order Details - {order.id}</DialogTitle>
                          <DialogDescription>
                            Complete order information and management
                          </DialogDescription>
                        </DialogHeader>
                        
                        {selectedOrder && (
                          <div className="space-y-6">
                            {/* Customer Info */}
                            <div>
                              <h3 className="font-semibold text-lg mb-3">Customer Information</h3>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                  <p className="text-sm text-gray-600">Name</p>
                                  <p className="font-medium">{selectedOrder.customerName}</p>
                                </div>
                                <div>
                                  <p className="text-sm text-gray-600">Phone</p>
                                  <p className="font-medium">{selectedOrder.customerPhone}</p>
                                </div>
                                <div>
                                  <p className="text-sm text-gray-600">Email</p>
                                  <p className="font-medium">{selectedOrder.customerEmail}</p>
                                </div>
                                <div>
                                  <p className="text-sm text-gray-600">Address</p>
                                  <p className="font-medium">{selectedOrder.address}</p>
                                </div>
                              </div>
                            </div>

                            <Separator />

                            {/* Order Items */}
                            <div>
                              <h3 className="font-semibold text-lg mb-3">Order Items</h3>
                              <div className="space-y-2">
                                {selectedOrder.items.map((item, index) => (
                                  <div key={index} className="flex justify-between items-start p-3 bg-gray-50 rounded">
                                    <div className="flex-1">
                                      <p className="font-medium">{item.name}</p>
                                      {item.options && (
                                        <p className="text-sm text-gray-600">{item.options.join(', ')}</p>
                                      )}
                                    </div>
                                    <div className="text-right">
                                      <p className="font-medium">{item.quantity}x {formatCurrency(item.price)}</p>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>

                            <Separator />

                            {/* Order Summary */}
                            <div>
                              <h3 className="font-semibold text-lg mb-3">Order Summary</h3>
                              <div className="space-y-2">
                                <div className="flex justify-between">
                                  <span>Subtotal</span>
                                  <span>{formatCurrency(selectedOrder.subtotal)}</span>
                                </div>
                                {selectedOrder.discount && (
                                  <div className="flex justify-between text-green-600">
                                    <span>Discount ({selectedOrder.promoCode})</span>
                                    <span>-{formatCurrency(selectedOrder.discount)}</span>
                                  </div>
                                )}
                                <div className="flex justify-between">
                                  <span>Delivery Fee</span>
                                  <span>{formatCurrency(selectedOrder.deliveryFee)}</span>
                                </div>
                                <Separator />
                                <div className="flex justify-between font-bold text-lg">
                                  <span>Total</span>
                                  <span>{formatCurrency(selectedOrder.total)}</span>
                                </div>
                              </div>
                            </div>

                            {selectedOrder.notes && (
                              <>
                                <Separator />
                                <div>
                                  <h3 className="font-semibold text-lg mb-2">Special Instructions</h3>
                                  <p className="text-gray-700 bg-gray-50 p-3 rounded">{selectedOrder.notes}</p>
                                </div>
                              </>
                            )}

                            <Separator />

                            {/* Status Management */}
                            <div>
                              <h3 className="font-semibold text-lg mb-3">Update Order Status</h3>
                              <div className="flex flex-wrap gap-2">
                                {['confirmed', 'preparing', 'ready', 'out-for-delivery', 'delivered'].map((status) => (
                                  <Button
                                    key={status}
                                    variant={selectedOrder.status === status ? 'default' : 'outline'}
                                    size="sm"
                                    onClick={() => updateOrderStatus(selectedOrder.id, status as Order['status'])}
                                  >
                                    {status.replace('-', ' ').toUpperCase()}
                                  </Button>
                                ))}
                                <Button
                                  variant="destructive"
                                  size="sm"
                                  onClick={() => updateOrderStatus(selectedOrder.id, 'cancelled')}
                                >
                                  CANCEL ORDER
                                </Button>
                              </div>
                            </div>
                          </div>
                        )}
                      </DialogContent>
                    </Dialog>

                    {/* Quick Status Update */}
                    <Select 
                      value={order.status} 
                      onValueChange={(value) => updateOrderStatus(order.id, value as Order['status'])}
                    >
                      <SelectTrigger className="w-36">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="confirmed">Confirmed</SelectItem>
                        <SelectItem value="preparing">Preparing</SelectItem>
                        <SelectItem value="ready">Ready</SelectItem>
                        <SelectItem value="out-for-delivery">Out for Delivery</SelectItem>
                        <SelectItem value="delivered">Delivered</SelectItem>
                        <SelectItem value="cancelled">Cancelled</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>

        {filteredOrders.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-500">
              <Filter className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-medium">No orders found</h3>
              <p className="mt-2">Try adjusting your search or filters</p>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default OrderManagement;