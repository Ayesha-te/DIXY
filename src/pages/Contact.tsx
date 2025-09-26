import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { MapPin, Phone, Mail, Clock, Car, Store } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  franchise: string;
  subject: string;
  message: string;
  orderNumber?: string;
}

interface Franchise {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  hours: {
    weekdays: string;
    weekends: string;
  };
  deliveryAreas: string[];
  features: string[];
}

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    franchise: '',
    subject: '',
    message: '',
    orderNumber: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const franchises: Franchise[] = [
    {
      id: 'westmorland',
      name: 'Dixy Chicken - Westmorland Rd',
      address: '123 Westmorland Road, Newcastle Upon Tyne, NE4 7YH',
      phone: '+44 191 123 4567',
      email: 'westmorland@dixychicken.co.uk',
      hours: {
        weekdays: '11:00 AM - 11:00 PM',
        weekends: '11:00 AM - 12:00 AM'
      },
      deliveryAreas: ['NE1', 'NE2', 'NE4', 'NE5', 'NE6', 'NE7'],
      features: ['Dine-in', 'Takeaway', 'Delivery', 'Card Payments']
    },
    {
      id: 'city-center',
      name: 'Dixy Chicken - City Center',
      address: '45 Grainger Street, Newcastle Upon Tyne, NE1 5JE',
      phone: '+44 191 234 5678',
      email: 'citycenter@dixychicken.co.uk',
      hours: {
        weekdays: '10:00 AM - 11:30 PM',
        weekends: '10:00 AM - 12:30 AM'
      },
      deliveryAreas: ['NE1', 'NE2', 'NE8', 'NE15'],
      features: ['Dine-in', 'Takeaway', 'Delivery', 'Late Night', 'Student Discount']
    },
    {
      id: 'riverside',
      name: 'Dixy Chicken - Riverside',
      address: '78 Riverside Drive, Newcastle Upon Tyne, NE8 2DJ',
      phone: '+44 191 345 6789',
      email: 'riverside@dixychicken.co.uk',
      hours: {
        weekdays: '11:30 AM - 10:30 PM',
        weekends: '11:30 AM - 11:30 PM'
      },
      deliveryAreas: ['NE8', 'NE9', 'NE16', 'NE21'],
      features: ['Dine-in', 'Takeaway', 'Delivery', 'Family Deals', 'Party Orders']
    }
  ];

  const subjects = [
    'General Inquiry',
    'Order Issue',
    'Food Quality',
    'Delivery Problem',
    'Payment Issue',
    'Franchise Information',
    'Complaint',
    'Compliment',
    'Suggestion',
    'Other'
  ];

  const handleInputChange = (field: keyof ContactFormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast({
        title: "Message Sent Successfully",
        description: "We've received your message and will get back to you within 24 hours."
      });

      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        franchise: '',
        subject: '',
        message: '',
        orderNumber: ''
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gray-900">Contact Us</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          We're here to help! Get in touch with us for any questions, feedback, or support you need.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact Form */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Send us a Message</CardTitle>
              <CardDescription>
                Fill out the form below and we'll get back to you as soon as possible
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      placeholder="+44 7123 456789"
                    />
                  </div>
                  <div>
                    <Label htmlFor="franchise">Franchise Location</Label>
                    <Select value={formData.franchise} onValueChange={(value) => handleInputChange('franchise', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a location" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="general">General Inquiry</SelectItem>
                        {franchises.map((franchise) => (
                          <SelectItem key={franchise.id} value={franchise.id}>
                            {franchise.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="subject">Subject *</Label>
                    <Select value={formData.subject} onValueChange={(value) => handleInputChange('subject', value)} required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a subject" />
                      </SelectTrigger>
                      <SelectContent>
                        {subjects.map((subject) => (
                          <SelectItem key={subject} value={subject}>
                            {subject}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="orderNumber">Order Number (if applicable)</Label>
                    <Input
                      id="orderNumber"
                      value={formData.orderNumber}
                      onChange={(e) => handleInputChange('orderNumber', e.target.value)}
                      placeholder="e.g., ORD-2025-001"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                    placeholder="Please describe your inquiry in detail..."
                    rows={6}
                    required
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full" 
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Contact Information */}
        <div className="space-y-6">
          {/* Quick Contact */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Contact</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium">Customer Service</p>
                  <p className="text-sm text-gray-600">+44 191 123 0000</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium">Email Support</p>
                  <p className="text-sm text-gray-600">support@dixychicken.co.uk</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium">Support Hours</p>
                  <p className="text-sm text-gray-600">Mon-Sun: 9:00 AM - 11:00 PM</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Emergency Contact */}
          <Card>
            <CardHeader>
              <CardTitle>Emergency Contact</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <p className="text-sm text-gray-600">
                  For urgent order issues or emergencies during delivery:
                </p>
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                  <p className="font-medium text-red-800">Emergency Hotline</p>
                  <p className="text-red-700">+44 191 999 8888</p>
                  <p className="text-xs text-red-600 mt-1">Available 24/7</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Franchise Locations */}
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900">Our Locations</h2>
          <p className="text-gray-600 mt-2">Visit us at any of our three convenient locations</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {franchises.map((franchise) => (
            <Card key={franchise.id} className="h-full">
              <CardHeader>
                <CardTitle className="text-lg">{franchise.name}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 text-gray-500 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-gray-700">{franchise.address}</p>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-gray-500" />
                    <p className="text-sm text-gray-700">{franchise.phone}</p>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-gray-500" />
                    <p className="text-sm text-gray-700">{franchise.email}</p>
                  </div>
                </div>

                <Separator />

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-gray-500" />
                    <div className="text-sm">
                      <p className="font-medium">Opening Hours</p>
                      <p className="text-gray-600">Mon-Fri: {franchise.hours.weekdays}</p>
                      <p className="text-gray-600">Sat-Sun: {franchise.hours.weekends}</p>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <Car className="h-4 w-4 text-gray-500 mt-0.5" />
                    <div className="text-sm">
                      <p className="font-medium">Delivery Areas</p>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {franchise.deliveryAreas.map((area) => (
                          <Badge key={area} variant="outline" className="text-xs">
                            {area}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <Store className="h-4 w-4 text-gray-500 mt-0.5" />
                    <div className="text-sm">
                      <p className="font-medium">Features</p>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {franchise.features.map((feature) => (
                          <Badge key={feature} variant="secondary" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <Button variant="outline" size="sm" className="w-full">
                    Get Directions
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Contact;