import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { 
  Store, 
  Clock, 
  Truck, 
  CreditCard, 
  Bell, 
  Mail, 
  Shield,
  Globe,
  Palette,
  Save
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import AdminLayout from '@/components/AdminLayout';

interface FranchiseSettings {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  deliveryFee: number;
  minimumOrder: number;
  deliveryRadius: number;
  isOpen: boolean;
  hours: {
    [key: string]: { open: string; close: string; closed: boolean };
  };
}

const AdminSettings: React.FC = () => {
  const { toast } = useToast();

  // General Settings
  const [generalSettings, setGeneralSettings] = useState({
    siteName: 'Dixy Chicken',
    tagline: 'Authentic Fried Chicken & Fast Food',
    contactEmail: 'info@dixychicken.co.uk',
    supportPhone: '+44 191 123 0000',
    currency: 'GBP',
    timezone: 'Europe/London',
    taxRate: 20,
    serviceChargeRate: 5
  });

  // Franchise Settings
  const [franchiseSettings, setFranchiseSettings] = useState<FranchiseSettings[]>([
    {
      id: 'westmorland',
      name: 'Dixy Chicken - Westmorland Rd',
      address: '123 Westmorland Road, Newcastle Upon Tyne, NE4 7YH',
      phone: '+44 191 123 4567',
      email: 'westmorland@dixychicken.co.uk',
      deliveryFee: 2.99,
      minimumOrder: 15.00,
      deliveryRadius: 5,
      isOpen: true,
      hours: {
        monday: { open: '11:00', close: '23:00', closed: false },
        tuesday: { open: '11:00', close: '23:00', closed: false },
        wednesday: { open: '11:00', close: '23:00', closed: false },
        thursday: { open: '11:00', close: '23:00', closed: false },
        friday: { open: '11:00', close: '00:00', closed: false },
        saturday: { open: '11:00', close: '00:00', closed: false },
        sunday: { open: '12:00', close: '22:00', closed: false }
      }
    }
  ]);

  // Payment Settings
  const [paymentSettings, setPaymentSettings] = useState({
    acceptCash: true,
    acceptCard: true,
    acceptPaypal: false,
    acceptApplePay: true,
    acceptGooglePay: true,
    stripePublicKey: 'pk_test_...',
    paypalClientId: '',
    minimumCardPayment: 5.00
  });

  // Notification Settings
  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    orderConfirmation: true,
    statusUpdates: true,
    promotionalEmails: false,
    adminOrderAlerts: true,
    lowStockAlerts: true,
    dailyReports: true
  });

  // Delivery Settings
  const [deliverySettings, setDeliverySettings] = useState({
    defaultDeliveryTime: 30,
    maxDeliveryTime: 60,
    freeDeliveryThreshold: 25.00,
    deliveryTimeSlots: true,
    scheduleOrders: true,
    maxAdvanceOrderDays: 7,
    deliveryZoneValidation: true
  });

  const handleSaveSettings = (section: string) => {
    toast({
      title: "Settings Saved",
      description: `${section} settings have been updated successfully.`
    });
  };

  const updateFranchiseHours = (franchiseId: string, day: string, field: string, value: string | boolean) => {
    setFranchiseSettings(prev => prev.map(franchise => 
      franchise.id === franchiseId 
        ? {
            ...franchise,
            hours: {
              ...franchise.hours,
              [day]: {
                ...franchise.hours[day],
                [field]: value
              }
            }
          }
        : franchise
    ));
  };

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Admin Settings</h1>
          <p className="text-gray-600 mt-1">Configure your restaurant management system</p>
        </div>

        <Tabs defaultValue="general" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-6">
            <TabsTrigger value="general">General</TabsTrigger>
            <TabsTrigger value="franchises">Franchises</TabsTrigger>
            <TabsTrigger value="payments">Payments</TabsTrigger>
            <TabsTrigger value="delivery">Delivery</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="appearance">Appearance</TabsTrigger>
          </TabsList>

          {/* General Settings */}
          <TabsContent value="general">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="h-5 w-5" />
                  General Settings
                </CardTitle>
                <CardDescription>
                  Basic configuration for your restaurant chain
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="siteName">Site Name</Label>
                    <Input
                      id="siteName"
                      value={generalSettings.siteName}
                      onChange={(e) => setGeneralSettings({...generalSettings, siteName: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="tagline">Tagline</Label>
                    <Input
                      id="tagline"
                      value={generalSettings.tagline}
                      onChange={(e) => setGeneralSettings({...generalSettings, tagline: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="contactEmail">Contact Email</Label>
                    <Input
                      id="contactEmail"
                      type="email"
                      value={generalSettings.contactEmail}
                      onChange={(e) => setGeneralSettings({...generalSettings, contactEmail: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="supportPhone">Support Phone</Label>
                    <Input
                      id="supportPhone"
                      value={generalSettings.supportPhone}
                      onChange={(e) => setGeneralSettings({...generalSettings, supportPhone: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="currency">Currency</Label>
                    <Select value={generalSettings.currency} onValueChange={(value) => setGeneralSettings({...generalSettings, currency: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="GBP">British Pound (£)</SelectItem>
                        <SelectItem value="USD">US Dollar ($)</SelectItem>
                        <SelectItem value="EUR">Euro (€)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="timezone">Timezone</Label>
                    <Select value={generalSettings.timezone} onValueChange={(value) => setGeneralSettings({...generalSettings, timezone: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Europe/London">Europe/London</SelectItem>
                        <SelectItem value="America/New_York">America/New_York</SelectItem>
                        <SelectItem value="Europe/Paris">Europe/Paris</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="taxRate">Tax Rate (%)</Label>
                    <Input
                      id="taxRate"
                      type="number"
                      step="0.1"
                      value={generalSettings.taxRate}
                      onChange={(e) => setGeneralSettings({...generalSettings, taxRate: parseFloat(e.target.value)})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="serviceChargeRate">Service Charge Rate (%)</Label>
                    <Input
                      id="serviceChargeRate"
                      type="number"
                      step="0.1"
                      value={generalSettings.serviceChargeRate}
                      onChange={(e) => setGeneralSettings({...generalSettings, serviceChargeRate: parseFloat(e.target.value)})}
                    />
                  </div>
                </div>

                <Button onClick={() => handleSaveSettings('General')} className="flex items-center gap-2">
                  <Save className="h-4 w-4" />
                  Save General Settings
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Franchise Settings */}
          <TabsContent value="franchises">
            <div className="space-y-6">
              {franchiseSettings.map((franchise) => (
                <Card key={franchise.id}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Store className="h-5 w-5" />
                      {franchise.name}
                    </CardTitle>
                    <CardDescription>
                      Configure settings for this franchise location
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div>
                        <Label>Franchise Name</Label>
                        <Input value={franchise.name} onChange={() => {}} />
                      </div>
                      <div>
                        <Label>Phone</Label>
                        <Input value={franchise.phone} onChange={() => {}} />
                      </div>
                      <div>
                        <Label>Email</Label>
                        <Input value={franchise.email} onChange={() => {}} />
                      </div>
                      <div>
                        <Label>Delivery Fee (£)</Label>
                        <Input type="number" step="0.01" value={franchise.deliveryFee} onChange={() => {}} />
                      </div>
                      <div>
                        <Label>Minimum Order (£)</Label>
                        <Input type="number" step="0.01" value={franchise.minimumOrder} onChange={() => {}} />
                      </div>
                      <div>
                        <Label>Delivery Radius (miles)</Label>
                        <Input type="number" value={franchise.deliveryRadius} onChange={() => {}} />
                      </div>
                    </div>

                    <div>
                      <Label>Address</Label>
                      <Textarea value={franchise.address} onChange={() => {}} />
                    </div>

                    <Separator />

                    {/* Opening Hours */}
                    <div>
                      <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        <Clock className="h-5 w-5" />
                        Opening Hours
                      </h4>
                      <div className="space-y-3">
                        {Object.entries(franchise.hours).map(([day, hours]) => (
                          <div key={day} className="flex items-center gap-4">
                            <div className="w-24">
                              <Label className="capitalize">{day}</Label>
                            </div>
                            <Switch
                              checked={!hours.closed}
                              onCheckedChange={(checked) => updateFranchiseHours(franchise.id, day, 'closed', !checked)}
                            />
                            {!hours.closed && (
                              <>
                                <Input
                                  type="time"
                                  value={hours.open}
                                  onChange={(e) => updateFranchiseHours(franchise.id, day, 'open', e.target.value)}
                                  className="w-32"
                                />
                                <span>to</span>
                                <Input
                                  type="time"
                                  value={hours.close}
                                  onChange={(e) => updateFranchiseHours(franchise.id, day, 'close', e.target.value)}
                                  className="w-32"
                                />
                              </>
                            )}
                            {hours.closed && <span className="text-gray-500">Closed</span>}
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              <Button onClick={() => handleSaveSettings('Franchise')} className="flex items-center gap-2">
                <Save className="h-4 w-4" />
                Save Franchise Settings
              </Button>
            </div>
          </TabsContent>

          {/* Payment Settings */}
          <TabsContent value="payments">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Payment Settings
                </CardTitle>
                <CardDescription>
                  Configure accepted payment methods and processors
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {Object.entries(paymentSettings).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between">
                      <Label htmlFor={key} className="capitalize">
                        {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                      </Label>
                      {typeof value === 'boolean' ? (
                        <Switch
                          id={key}
                          checked={value}
                          onCheckedChange={(checked) => setPaymentSettings({...paymentSettings, [key]: checked})}
                        />
                      ) : typeof value === 'number' ? (
                        <Input
                          id={key}
                          type="number"
                          step="0.01"
                          value={value}
                          onChange={(e) => setPaymentSettings({...paymentSettings, [key]: parseFloat(e.target.value)})}
                          className="w-32"
                        />
                      ) : (
                        <Input
                          id={key}
                          value={value}
                          onChange={(e) => setPaymentSettings({...paymentSettings, [key]: e.target.value})}
                          className="w-64"
                        />
                      )}
                    </div>
                  ))}
                </div>

                <Button onClick={() => handleSaveSettings('Payment')} className="flex items-center gap-2">
                  <Save className="h-4 w-4" />
                  Save Payment Settings
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Delivery Settings */}
          <TabsContent value="delivery">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Truck className="h-5 w-5" />
                  Delivery Settings
                </CardTitle>
                <CardDescription>
                  Configure delivery options and time slots
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {Object.entries(deliverySettings).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between">
                      <Label htmlFor={key} className="capitalize">
                        {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                      </Label>
                      {typeof value === 'boolean' ? (
                        <Switch
                          id={key}
                          checked={value}
                          onCheckedChange={(checked) => setDeliverySettings({...deliverySettings, [key]: checked})}
                        />
                      ) : (
                        <Input
                          id={key}
                          type="number"
                          step={key.includes('Threshold') ? "0.01" : "1"}
                          value={value}
                          onChange={(e) => setDeliverySettings({...deliverySettings, [key]: parseFloat(e.target.value)})}
                          className="w-32"
                        />
                      )}
                    </div>
                  ))}
                </div>

                <Button onClick={() => handleSaveSettings('Delivery')} className="flex items-center gap-2">
                  <Save className="h-4 w-4" />
                  Save Delivery Settings
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notification Settings */}
          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Notification Settings
                </CardTitle>
                <CardDescription>
                  Configure email, SMS, and push notifications
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  {Object.entries(notificationSettings).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between">
                      <Label htmlFor={key} className="capitalize">
                        {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                      </Label>
                      <Switch
                        id={key}
                        checked={value}
                        onCheckedChange={(checked) => setNotificationSettings({...notificationSettings, [key]: checked})}
                      />
                    </div>
                  ))}
                </div>

                <Button onClick={() => handleSaveSettings('Notification')} className="flex items-center gap-2">
                  <Save className="h-4 w-4" />
                  Save Notification Settings
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Appearance Settings */}
          <TabsContent value="appearance">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Palette className="h-5 w-5" />
                  Appearance Settings
                </CardTitle>
                <CardDescription>
                  Customize the look and feel of your application
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label>Primary Color</Label>
                    <Input type="color" defaultValue="#dc2626" />
                  </div>
                  <div>
                    <Label>Secondary Color</Label>
                    <Input type="color" defaultValue="#f59e0b" />
                  </div>
                  <div>
                    <Label>Logo Upload</Label>
                    <Input type="file" accept="image/*" />
                  </div>
                  <div>
                    <Label>Favicon Upload</Label>
                    <Input type="file" accept="image/x-icon,image/png" />
                  </div>
                </div>

                <div>
                  <Label>Custom CSS</Label>
                  <Textarea 
                    placeholder="Add your custom CSS here..."
                    rows={6}
                  />
                </div>

                <Button onClick={() => handleSaveSettings('Appearance')} className="flex items-center gap-2">
                  <Save className="h-4 w-4" />
                  Save Appearance Settings
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  );
};

export default AdminSettings;