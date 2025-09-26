import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  ShoppingBag, 
  Users, 
  Clock,
  Calendar,
  Download,
  BarChart3,
  PieChart,
  Activity
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import AdminLayout from '@/components/AdminLayout';

const AdminAnalytics: React.FC = () => {
  const { toast } = useToast();
  const [timeRange, setTimeRange] = useState('7d');
  const [franchise, setFranchise] = useState('all');

  const salesData = {
    today: { value: 2847.50, change: 12.5, trend: 'up' },
    week: { value: 18652.30, change: -3.2, trend: 'down' },
    month: { value: 78234.15, change: 8.7, trend: 'up' },
    year: { value: 892475.60, change: 15.3, trend: 'up' }
  };

  const topItems = [
    { name: 'Chicken Wings (8pc)', orders: 234, revenue: 2808.00, trend: 'up' },
    { name: 'Margherita Pizza', orders: 189, revenue: 1701.00, trend: 'up' },
    { name: 'Veggie Burger', orders: 156, revenue: 1248.00, trend: 'down' },
    { name: 'Chicken Wrap', orders: 134, revenue: 938.00, trend: 'up' },
    { name: 'Fish & Chips', orders: 98, revenue: 882.00, trend: 'down' }
  ];

  const franchisePerformance = [
    { name: 'Westmorland Road', orders: 1247, revenue: 23456.50, growth: 12.5 },
    { name: 'Riverside', orders: 1089, revenue: 20134.25, growth: 8.3 },
    { name: 'City Centre', orders: 956, revenue: 18923.75, growth: -2.1 }
  ];

  const hourlyData = [
    { hour: '09:00', orders: 12 }, { hour: '10:00', orders: 8 }, { hour: '11:00', orders: 15 },
    { hour: '12:00', orders: 45 }, { hour: '13:00', orders: 67 }, { hour: '14:00', orders: 34 },
    { hour: '15:00', orders: 23 }, { hour: '16:00', orders: 19 }, { hour: '17:00', orders: 38 },
    { hour: '18:00', orders: 78 }, { hour: '19:00', orders: 89 }, { hour: '20:00', orders: 65 },
    { hour: '21:00', orders: 43 }, { hour: '22:00', orders: 25 }, { hour: '23:00', orders: 12 }
  ];

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
            <p className="text-gray-600 mt-1">Track performance and insights</p>
          </div>
          <div className="flex items-center gap-3">
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="24h">Last 24h</SelectItem>
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
                <SelectItem value="90d">Last 90 days</SelectItem>
              </SelectContent>
            </Select>
            <Select value={franchise} onValueChange={setFranchise}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Franchises</SelectItem>
                <SelectItem value="westmorland">Westmorland Road</SelectItem>
                <SelectItem value="riverside">Riverside</SelectItem>
                <SelectItem value="city">City Centre</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="flex items-center gap-2">
              <Download className="h-4 w-4" />
              Export
            </Button>
          </div>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="sales">Sales</TabsTrigger>
            <TabsTrigger value="customers">Customers</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Today's Revenue</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">£{salesData.today.value.toFixed(2)}</div>
                  <div className="flex items-center text-xs">
                    {salesData.today.trend === 'up' ? (
                      <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
                    ) : (
                      <TrendingDown className="h-3 w-3 text-red-500 mr-1" />
                    )}
                    <span className={salesData.today.trend === 'up' ? 'text-green-500' : 'text-red-500'}>
                      {salesData.today.change}%
                    </span>
                    <span className="text-muted-foreground ml-1">from yesterday</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
                  <ShoppingBag className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">147</div>
                  <p className="text-xs text-muted-foreground">+8 from yesterday</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Active Customers</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">1,247</div>
                  <p className="text-xs text-muted-foreground">+12% this month</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Avg Delivery Time</CardTitle>
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">28m</div>
                  <p className="text-xs text-muted-foreground">-2min from target</p>
                </CardContent>
              </Card>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Hourly Orders</CardTitle>
                  <CardDescription>Orders distributed throughout the day</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {hourlyData.slice(10, 15).map((item, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <span className="text-sm font-medium">{item.hour}</span>
                        <div className="flex items-center gap-2">
                          <div className="w-32 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-red-500 h-2 rounded-full" 
                              style={{ width: `${(item.orders / 89) * 100}%` }}
                            />
                          </div>
                          <span className="text-sm text-gray-600 w-8">{item.orders}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Top Performing Items</CardTitle>
                  <CardDescription>Best sellers this week</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {topItems.slice(0, 5).map((item, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center text-sm font-medium">
                            {index + 1}
                          </div>
                          <div>
                            <p className="font-medium text-sm">{item.name}</p>
                            <p className="text-xs text-gray-500">{item.orders} orders</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-sm">£{item.revenue.toFixed(2)}</p>
                          <div className="flex items-center justify-end">
                            {item.trend === 'up' ? (
                              <TrendingUp className="h-3 w-3 text-green-500" />
                            ) : (
                              <TrendingDown className="h-3 w-3 text-red-500" />
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="sales" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>This Week</CardTitle>
                  <CardDescription>Sales performance</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">£{salesData.week.value.toFixed(2)}</div>
                  <div className="flex items-center mt-2">
                    <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                    <span className="text-red-500 text-sm">{Math.abs(salesData.week.change)}% down</span>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>This Month</CardTitle>
                  <CardDescription>Monthly revenue</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">£{salesData.month.value.toFixed(2)}</div>
                  <div className="flex items-center mt-2">
                    <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                    <span className="text-green-500 text-sm">{salesData.month.change}% up</span>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>This Year</CardTitle>
                  <CardDescription>Annual performance</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">£{salesData.year.value.toFixed(2)}</div>
                  <div className="flex items-center mt-2">
                    <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                    <span className="text-green-500 text-sm">{salesData.year.change}% up</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="customers" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Customer Segments</CardTitle>
                  <CardDescription>Customer distribution by spending</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">VIP (£1000+)</span>
                      <Badge className="bg-purple-100 text-purple-800">47 customers</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Gold (£500-£999)</span>
                      <Badge className="bg-yellow-100 text-yellow-800">156 customers</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Silver (£200-£499)</span>
                      <Badge className="bg-gray-100 text-gray-800">234 customers</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Bronze (&lt;£200)</span>
                      <Badge className="bg-orange-100 text-orange-800">810 customers</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Customer Retention</CardTitle>
                  <CardDescription>Repeat order statistics</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>New Customers</span>
                        <span>23%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-blue-500 h-2 rounded-full" style={{ width: '23%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Returning Customers</span>
                        <span>77%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: '77%' }}></div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="performance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Franchise Performance</CardTitle>
                <CardDescription>Comparing all franchise locations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {franchisePerformance.map((franchise, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium text-red-700">{index + 1}</span>
                        </div>
                        <div>
                          <h3 className="font-medium">{franchise.name}</h3>
                          <p className="text-sm text-gray-500">{franchise.orders} orders</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">£{franchise.revenue.toFixed(2)}</p>
                        <div className="flex items-center">
                          {franchise.growth > 0 ? (
                            <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
                          ) : (
                            <TrendingDown className="h-3 w-3 text-red-500 mr-1" />
                          )}
                          <span className={`text-sm ${franchise.growth > 0 ? 'text-green-500' : 'text-red-500'}`}>
                            {Math.abs(franchise.growth)}%
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  );
};

export default AdminAnalytics;