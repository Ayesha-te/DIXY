import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Plus, 
  MapPin, 
  Edit, 
  Trash2,
  Clock,
  Phone,
  Mail,
  Users,
  TrendingUp,
  Navigation,
  Store
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import AdminLayout from '@/components/AdminLayout';

interface Location {
  id: string;
  name: string;
  address: string;
  postcode: string;
  phone: string;
  email: string;
  manager: string;
  isActive: boolean;
  deliveryRadius: number;
  openingHours: {
    [key: string]: { open: string; close: string; closed: boolean };
  };
  stats: {
    dailyOrders: number;
    monthlyRevenue: number;
    staffCount: number;
    rating: number;
  };
}

const AdminLocations: React.FC = () => {
  const { toast } = useToast();
  
  const [locations] = useState<Location[]>([
    {
      id: '1',
      name: 'Dixy Chicken - Westmorland Road',
      address: '123 Westmorland Road, Newcastle Upon Tyne',
      postcode: 'NE4 7YH',
      phone: '+44 191 123 4567',
      email: 'westmorland@dixychicken.co.uk',
      manager: 'John Smith',
      isActive: true,
      deliveryRadius: 5,
      openingHours: {
        monday: { open: '11:00', close: '23:00', closed: false },
        tuesday: { open: '11:00', close: '23:00', closed: false },
        wednesday: { open: '11:00', close: '23:00', closed: false },
        thursday: { open: '11:00', close: '23:00', closed: false },
        friday: { open: '11:00', close: '00:00', closed: false },
        saturday: { open: '11:00', close: '00:00', closed: false },
        sunday: { open: '12:00', close: '22:00', closed: false }
      },
      stats: {
        dailyOrders: 45,
        monthlyRevenue: 23456.50,
        staffCount: 12,
        rating: 4.6
      }
    },
    {
      id: '2',
      name: 'Dixy Chicken - Riverside',
      address: '456 Riverside Drive, Newcastle Upon Tyne',
      postcode: 'NE8 1HG',
      phone: '+44 191 234 5678',
      email: 'riverside@dixychicken.co.uk',
      manager: 'Sarah Johnson',
      isActive: true,
      deliveryRadius: 4,
      openingHours: {
        monday: { open: '11:00', close: '22:30', closed: false },
        tuesday: { open: '11:00', close: '22:30', closed: false },
        wednesday: { open: '11:00', close: '22:30', closed: false },
        thursday: { open: '11:00', close: '22:30', closed: false },
        friday: { open: '11:00', close: '23:30', closed: false },
        saturday: { open: '11:00', close: '23:30', closed: false },
        sunday: { open: '12:00', close: '22:00', closed: false }
      },
      stats: {
        dailyOrders: 38,
        monthlyRevenue: 19234.75,
        staffCount: 10,
        rating: 4.4
      }
    },
    {
      id: '3',
      name: 'Dixy Chicken - City Centre',
      address: '789 High Street, Newcastle Upon Tyne',
      postcode: 'NE1 1AB',
      phone: '+44 191 345 6789',
      email: 'city@dixychicken.co.uk',
      manager: 'Mike Wilson',
      isActive: false,
      deliveryRadius: 3,
      openingHours: {
        monday: { open: '10:00', close: '22:00', closed: false },
        tuesday: { open: '10:00', close: '22:00', closed: false },
        wednesday: { open: '10:00', close: '22:00', closed: false },
        thursday: { open: '10:00', close: '22:00', closed: false },
        friday: { open: '10:00', close: '23:00', closed: false },
        saturday: { open: '10:00', close: '23:00', closed: false },
        sunday: { open: '11:00', close: '21:00', closed: false }
      },
      stats: {
        dailyOrders: 0,
        monthlyRevenue: 0,
        staffCount: 8,
        rating: 4.2
      }
    }
  ]);

  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Locations Management</h1>
            <p className="text-gray-600 mt-1">Manage franchise locations and settings</p>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="flex items-center gap-2">
                <Plus className="h-4 w-4" />
                Add Location
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Add New Location</DialogTitle>
                <DialogDescription>Create a new franchise location</DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <Label htmlFor="name">Location Name</Label>
                  <Input id="name" placeholder="Dixy Chicken - Location Name" />
                </div>
                <div className="col-span-2">
                  <Label htmlFor="address">Address</Label>
                  <Textarea id="address" placeholder="Full address" />
                </div>
                <div>
                  <Label htmlFor="postcode">Postcode</Label>
                  <Input id="postcode" placeholder="NE1 1AB" />
                </div>
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" placeholder="+44 191 123 4567" />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="location@dixychicken.co.uk" />
                </div>
                <div>
                  <Label htmlFor="manager">Manager</Label>
                  <Input id="manager" placeholder="Manager Name" />
                </div>
                <div className="col-span-2">
                  <Button className="w-full">Add Location</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Locations</CardTitle>
              <Store className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{locations.length}</div>
              <p className="text-xs text-muted-foreground">{locations.filter(l => l.isActive).length} active</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Daily Orders</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{locations.reduce((sum, l) => sum + l.stats.dailyOrders, 0)}</div>
              <p className="text-xs text-muted-foreground">Across all locations</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">£{locations.reduce((sum, l) => sum + l.stats.monthlyRevenue, 0).toFixed(2)}</div>
              <p className="text-xs text-muted-foreground">Total across locations</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Staff</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{locations.reduce((sum, l) => sum + l.stats.staffCount, 0)}</div>
              <p className="text-xs text-muted-foreground">Employees</p>
            </CardContent>
          </Card>
        </div>

        {/* Locations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {locations.map((location) => (
            <Card key={location.id} className="hover:shadow-lg transition-shadow cursor-pointer" 
                  onClick={() => setSelectedLocation(location)}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{location.name}</CardTitle>
                  <Badge className={location.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                    {location.isActive ? 'Active' : 'Inactive'}
                  </Badge>
                </div>
                <CardDescription className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {location.address}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span>Daily Orders:</span>
                    <span className="font-medium">{location.stats.dailyOrders}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>Monthly Revenue:</span>
                    <span className="font-medium">£{location.stats.monthlyRevenue.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>Staff Count:</span>
                    <span className="font-medium">{location.stats.staffCount}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>Rating:</span>
                    <span className="font-medium flex items-center gap-1">
                      ⭐ {location.stats.rating}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-gray-500">
                    <Phone className="h-3 w-3" />
                    {location.phone}
                  </div>
                  <div className="flex items-center gap-1 text-sm text-gray-500">
                    <Mail className="h-3 w-3" />
                    {location.email}
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Button size="sm" variant="outline" className="flex-1">
                      <Edit className="h-3 w-3 mr-1" />
                      Edit
                    </Button>
                    <Button size="sm" variant="outline">
                      <Navigation className="h-3 w-3" />
                    </Button>
                    <Button size="sm" variant="destructive">
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Location Detail Dialog */}
        {selectedLocation && (
          <Dialog open={!!selectedLocation} onOpenChange={() => setSelectedLocation(null)}>
            <DialogContent className="max-w-4xl">
              <DialogHeader>
                <DialogTitle>{selectedLocation.name}</DialogTitle>
                <DialogDescription>Location details and management</DialogDescription>
              </DialogHeader>
              <Tabs defaultValue="info" className="space-y-4">
                <TabsList>
                  <TabsTrigger value="info">Information</TabsTrigger>
                  <TabsTrigger value="hours">Opening Hours</TabsTrigger>
                  <TabsTrigger value="stats">Statistics</TabsTrigger>
                </TabsList>
                
                <TabsContent value="info" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Address</Label>
                      <p className="text-sm text-gray-600">{selectedLocation.address}</p>
                    </div>
                    <div>
                      <Label>Postcode</Label>
                      <p className="text-sm text-gray-600">{selectedLocation.postcode}</p>
                    </div>
                    <div>
                      <Label>Phone</Label>
                      <p className="text-sm text-gray-600">{selectedLocation.phone}</p>
                    </div>
                    <div>
                      <Label>Email</Label>
                      <p className="text-sm text-gray-600">{selectedLocation.email}</p>
                    </div>
                    <div>
                      <Label>Manager</Label>
                      <p className="text-sm text-gray-600">{selectedLocation.manager}</p>
                    </div>
                    <div>
                      <Label>Delivery Radius</Label>
                      <p className="text-sm text-gray-600">{selectedLocation.deliveryRadius} miles</p>
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="hours" className="space-y-4">
                  <div className="space-y-3">
                    {Object.entries(selectedLocation.openingHours).map(([day, hours]) => (
                      <div key={day} className="flex items-center justify-between p-3 border rounded">
                        <span className="font-medium capitalize">{day}</span>
                        {hours.closed ? (
                          <Badge variant="secondary">Closed</Badge>
                        ) : (
                          <span className="text-sm">{hours.open} - {hours.close}</span>
                        )}
                      </div>
                    ))}
                  </div>
                </TabsContent>
                
                <TabsContent value="stats" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-sm">Daily Orders</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">{selectedLocation.stats.dailyOrders}</div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-sm">Monthly Revenue</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">£{selectedLocation.stats.monthlyRevenue.toFixed(2)}</div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-sm">Staff Count</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">{selectedLocation.stats.staffCount}</div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-sm">Rating</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">⭐ {selectedLocation.stats.rating}</div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminLocations;