import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DollarSign, Package, TrendingUp, Users, Clock, MapPin } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import AdminLayout from '@/components/AdminLayout';

interface DashboardStats {
  totalOrdersToday: number;
  revenueToday: number;
  totalOrders: number;
  totalRevenue: number;
  topItems: Array<{
    id: string;
    name: string;
    orders: number;
    revenue: number;
  }>;
  recentOrders: Array<{
    id: string;
    customerName: string;
    total: number;
    status: string;
    franchise: string;
    time: string;
  }>;
}

const AdminDashboard: React.FC = () => {
  const [selectedFranchise, setSelectedFranchise] = useState<string>('all');
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const franchises = [
    { id: 'all', name: 'All Franchises' },
    { id: 'westmorland', name: 'Dixy Chicken - Westmorland Rd' },
    { id: 'city-center', name: 'Dixy Chicken - City Center' },
    { id: 'riverside', name: 'Dixy Chicken - Riverside' }
  ];

  // Mock data fetch
  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      // Simulate API call
      setTimeout(() => {
        const mockStats: DashboardStats = {
          totalOrdersToday: 47,
          revenueToday: 1247.50,
          totalOrders: 2845,
          totalRevenue: 48932.75,
          topItems: [
            { id: '1', name: 'Chicken Wings (8pc)', orders: 156, revenue: 1872.00 },
            { id: '2', name: 'Margherita Pizza', orders: 134, revenue: 1206.00 },
            { id: '3', name: 'Veggie Burger', orders: 89, revenue: 712.00 },
            { id: '4', name: 'Chicken Wrap', orders: 67, revenue: 469.00 },
            { id: '5', name: 'Fish & Chips', orders: 45, revenue: 405.00 }
          ],
          recentOrders: [
            { id: 'ORD-001', customerName: 'John Smith', total: 24.99, status: 'preparing', franchise: 'Westmorland Rd', time: '2 mins ago' },
            { id: 'ORD-002', customerName: 'Emma Wilson', total: 18.50, status: 'delivered', franchise: 'City Center', time: '5 mins ago' },
            { id: 'ORD-003', customerName: 'Mike Johnson', total: 32.75, status: 'out-for-delivery', franchise: 'Riverside', time: '8 mins ago' },
            { id: 'ORD-004', customerName: 'Sarah Davis', total: 15.99, status: 'confirmed', franchise: 'Westmorland Rd', time: '12 mins ago' },
            { id: 'ORD-005', customerName: 'Tom Brown', total: 28.45, status: 'preparing', franchise: 'City Center', time: '15 mins ago' }
          ]
        };
        setStats(mockStats);
        setLoading(false);
      }, 1000);
    };

    fetchStats();
  }, [selectedFranchise]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-blue-100 text-blue-800';
      case 'preparing': return 'bg-yellow-100 text-yellow-800';
      case 'out-for-delivery': return 'bg-purple-100 text-purple-800';
      case 'delivered': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatStatus = (status: string) => {
    return status.split('-').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="max-w-7xl mx-auto px-6 space-y-6">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-200 rounded w-1/4"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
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
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-600 mt-1">Manage your Dixy Chicken franchises</p>
          </div>
        
          <div className="flex items-center gap-4">
            <Select value={selectedFranchise} onValueChange={setSelectedFranchise}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Select franchise" />
              </SelectTrigger>
              <SelectContent>
                {franchises.map((franchise) => (
                  <SelectItem key={franchise.id} value={franchise.id}>
                    {franchise.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Button 
              onClick={() => toast({ title: "Data refreshed", description: "Dashboard data has been updated." })}
              variant="outline"
            >
              Refresh
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Orders</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.totalOrdersToday}</div>
            <p className="text-xs text-muted-foreground">
              +12% from yesterday
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">£{stats?.revenueToday.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">
              +8% from yesterday
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.totalOrders}</div>
            <p className="text-xs text-muted-foreground">
              All-time orders
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">£{stats?.totalRevenue.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">
              All-time revenue
            </p>
          </CardContent>
        </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Items */}
        <Card>
          <CardHeader>
            <CardTitle>Top Selling Items</CardTitle>
            <CardDescription>Most popular items across all franchises</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {stats?.topItems.map((item, index) => (
                <div key={item.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-medium">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-gray-500">{item.orders} orders</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">£{item.revenue.toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Orders */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
            <CardDescription>Latest orders from all franchises</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {stats?.recentOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between border-b pb-3 last:border-b-0">
                  <div className="flex items-center gap-3">
                    <div className="flex flex-col">
                      <p className="font-medium">{order.id}</p>
                      <p className="text-sm text-gray-500">{order.customerName}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <MapPin className="h-3 w-3 text-gray-400" />
                        <span className="text-xs text-gray-400">{order.franchise}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right flex flex-col items-end gap-1">
                    <p className="font-medium">£{order.total.toFixed(2)}</p>
                    <Badge className={getStatusColor(order.status)}>
                      {formatStatus(order.status)}
                    </Badge>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3 text-gray-400" />
                      <span className="text-xs text-gray-400">{order.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;