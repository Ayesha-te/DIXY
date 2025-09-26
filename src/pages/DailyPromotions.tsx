import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { 
  Gift, 
  Clock, 
  Star, 
  Percent, 
  Copy, 
  CheckCircle, 
  Calendar,
  Flame,
  Users,
  ShoppingCart,
  Tag
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useCart } from '@/lib/cart-context';
import { useFranchise } from '@/lib/franchise-context';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

interface Promotion {
  id: string;
  title: string;
  description: string;
  discount: string;
  code?: string;
  validUntil: string;
  type: 'percentage' | 'fixed' | 'bogo' | 'free-delivery';
  minimumOrder?: number;
  maxDiscount?: number;
  category: 'daily-deal' | 'limited-time' | 'weekend' | 'loyalty' | 'new-customer';
  image?: string;
  featured: boolean;
  remainingUses?: number;
  totalUses?: number;
  franchiseSpecific?: string[];
}

const DailyPromotions: React.FC = () => {
  const [promotions, setPromotions] = useState<Promotion[]>([]);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>('all');
  const { toast } = useToast();
  const { addItem } = useCart();
  const { selectedFranchise } = useFranchise();

  // Mock promotions data
  useEffect(() => {
    const mockPromotions: Promotion[] = [
      {
        id: '1',
        title: '🔥 Today Only: 30% Off Family Feast',
        description: 'Perfect for sharing! Get our family meal deal with 8pc chicken, 2 sides, and drinks.',
        discount: '30% OFF',
        code: 'FAMILY30',
        validUntil: '2025-09-26T23:59:59Z',
        type: 'percentage',
        minimumOrder: 25,
        maxDiscount: 15,
        category: 'daily-deal',
        featured: true,
        remainingUses: 47,
        totalUses: 100
      },
      {
        id: '2',
        title: 'Free Delivery Friday',
        description: 'No delivery charges on orders over £15. Valid all day!',
        discount: 'FREE DELIVERY',
        code: 'FREEDEL',
        validUntil: '2025-09-26T23:59:59Z',
        type: 'free-delivery',
        minimumOrder: 15,
        category: 'daily-deal',
        featured: true,
        remainingUses: 234,
        totalUses: 500
      },
      {
        id: '3',
        title: 'Buy 1 Get 1 Free Pizza',
        description: 'Order any large pizza and get a second one absolutely free!',
        discount: 'BOGO',
        code: 'PIZZA2FOR1',
        validUntil: '2025-09-28T23:59:59Z',
        type: 'bogo',
        category: 'weekend',
        featured: false,
        franchiseSpecific: ['westmorland', 'city-center']
      },
      {
        id: '4',
        title: 'Student Special - 20% Off',
        description: 'Valid student ID required. Available Monday to Thursday.',
        discount: '20% OFF',
        code: 'STUDENT20',
        validUntil: '2025-09-30T23:59:59Z',
        type: 'percentage',
        minimumOrder: 10,
        category: 'limited-time',
        featured: false
      },
      {
        id: '5',
        title: 'New Customer Welcome',
        description: 'First order? Enjoy £5 off your first purchase!',
        discount: '£5 OFF',
        code: 'WELCOME5',
        validUntil: '2025-10-31T23:59:59Z',
        type: 'fixed',
        minimumOrder: 20,
        category: 'new-customer',
        featured: true
      },
      {
        id: '6',
        title: 'Lunch Rush Special',
        description: 'Quick lunch deals available 12-2pm. Chicken wrap + drink combo.',
        discount: '£2 OFF',
        validUntil: '2025-09-26T14:00:00Z',
        type: 'fixed',
        category: 'daily-deal',
        featured: false
      },
      {
        id: '7',
        title: 'Loyalty Points Double Up',
        description: 'Earn 2x loyalty points on all orders today!',
        discount: '2X POINTS',
        validUntil: '2025-09-26T23:59:59Z',
        type: 'percentage',
        category: 'loyalty',
        featured: false
      }
    ];

    setPromotions(mockPromotions);
  }, []);

  const copyToClipboard = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      toast({
        title: "Promo code copied!",
        description: `Code "${code}" copied to clipboard`
      });
      setTimeout(() => setCopiedCode(null), 3000);
    } catch (error) {
      toast({
        title: "Failed to copy",
        description: "Please copy the code manually",
        variant: "destructive"
      });
    }
  };

  const getTimeRemaining = (validUntil: string) => {
    const now = new Date();
    const end = new Date(validUntil);
    const diff = end.getTime() - now.getTime();
    
    if (diff <= 0) return 'Expired';
    
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (hours > 24) {
      const days = Math.floor(hours / 24);
      return `${days} day${days > 1 ? 's' : ''} left`;
    }
    
    if (hours > 0) {
      return `${hours}h ${minutes}m left`;
    }
    
    return `${minutes}m left`;
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'daily-deal': return <Flame className="h-4 w-4" />;
      case 'limited-time': return <Clock className="h-4 w-4" />;
      case 'weekend': return <Calendar className="h-4 w-4" />;
      case 'loyalty': return <Star className="h-4 w-4" />;
      case 'new-customer': return <Gift className="h-4 w-4" />;
      default: return <Tag className="h-4 w-4" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'daily-deal': return 'bg-red-100 text-red-800 border-red-200';
      case 'limited-time': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'weekend': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'loyalty': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'new-customer': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const isPromotionValid = (promotion: Promotion) => {
    if (promotion.franchiseSpecific && selectedFranchise) {
      return promotion.franchiseSpecific.includes(selectedFranchise.id);
    }
    return true;
  };

  const filteredPromotions = promotions.filter(promo => {
    if (filter === 'all') return true;
    return promo.category === filter;
  }).filter(isPromotionValid);

  const featuredPromotions = filteredPromotions.filter(promo => promo.featured);
  const regularPromotions = filteredPromotions.filter(promo => !promo.featured);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            🎉 Daily Promotions & Special Offers
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Save big on your favorite Dixy Chicken meals! Check back daily for new deals and limited-time offers.
          </p>
        </div>

        {/* Franchise Notice */}
        {selectedFranchise && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-blue-600" />
              <p className="text-blue-800">
                Showing promotions available at <span className="font-semibold">{selectedFranchise.name}</span>
              </p>
            </div>
          </div>
        )}

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {[
            { key: 'all', label: 'All Offers' },
            { key: 'daily-deal', label: 'Daily Deals' },
            { key: 'limited-time', label: 'Limited Time' },
            { key: 'weekend', label: 'Weekend' },
            { key: 'loyalty', label: 'Loyalty' },
            { key: 'new-customer', label: 'New Customer' }
          ].map(({ key, label }) => (
            <Button
              key={key}
              variant={filter === key ? 'default' : 'outline'}
              onClick={() => setFilter(key)}
              className="flex items-center gap-2"
            >
              {getCategoryIcon(key)}
              {label}
            </Button>
          ))}
        </div>

        {/* Featured Promotions */}
        {featuredPromotions.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Star className="h-6 w-6 text-yellow-500" />
              Featured Deals
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredPromotions.map((promo) => (
                <Card key={promo.id} className="relative overflow-hidden border-2 border-yellow-200 bg-gradient-to-br from-yellow-50 to-orange-50">
                  {promo.featured && (
                    <div className="absolute top-0 right-0">
                      <div className="bg-yellow-500 text-white px-3 py-1 text-xs font-bold transform rotate-12 translate-x-2 -translate-y-1">
                        FEATURED
                      </div>
                    </div>
                  )}
                  
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start gap-2">
                      <CardTitle className="text-lg leading-tight">{promo.title}</CardTitle>
                      <Badge className={`${getCategoryColor(promo.category)} text-xs`}>
                        {getCategoryIcon(promo.category)}
                        <span className="ml-1 capitalize">{promo.category.replace('-', ' ')}</span>
                      </Badge>
                    </div>
                    <CardDescription className="text-sm">{promo.description}</CardDescription>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="text-2xl font-bold text-red-600">{promo.discount}</div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 text-sm text-gray-600">
                          <Clock className="h-3 w-3" />
                          {getTimeRemaining(promo.validUntil)}
                        </div>
                      </div>
                    </div>

                    {promo.code && (
                      <div className="bg-white border-2 border-dashed border-gray-300 rounded-lg p-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-xs text-gray-600 mb-1">Promo Code</p>
                            <p className="font-mono font-bold text-lg">{promo.code}</p>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => copyToClipboard(promo.code!)}
                            className="flex items-center gap-2"
                          >
                            {copiedCode === promo.code ? (
                              <CheckCircle className="h-4 w-4 text-green-600" />
                            ) : (
                              <Copy className="h-4 w-4" />
                            )}
                          </Button>
                        </div>
                      </div>
                    )}

                    {promo.minimumOrder && (
                      <p className="text-xs text-gray-600">
                        *Minimum order £{promo.minimumOrder.toFixed(2)} required
                      </p>
                    )}

                    {promo.remainingUses && promo.totalUses && (
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs text-gray-600">
                          <span>Remaining uses</span>
                          <span>{promo.remainingUses}/{promo.totalUses}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${(promo.remainingUses / promo.totalUses) * 100}%` }}
                          />
                        </div>
                      </div>
                    )}

                    <Button className="w-full" variant="default">
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      Order Now
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Regular Promotions */}
        {regularPromotions.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              {featuredPromotions.length > 0 ? 'More Great Deals' : 'Current Promotions'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {regularPromotions.map((promo) => (
                <Card key={promo.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start gap-2">
                      <CardTitle className="text-lg leading-tight">{promo.title}</CardTitle>
                      <Badge variant="outline" className={`${getCategoryColor(promo.category)} text-xs`}>
                        {getCategoryIcon(promo.category)}
                        <span className="ml-1 capitalize">{promo.category.replace('-', ' ')}</span>
                      </Badge>
                    </div>
                    <CardDescription className="text-sm">{promo.description}</CardDescription>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="text-xl font-bold text-red-600">{promo.discount}</div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 text-sm text-gray-600">
                          <Clock className="h-3 w-3" />
                          {getTimeRemaining(promo.validUntil)}
                        </div>
                      </div>
                    </div>

                    {promo.code && (
                      <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-xs text-gray-600 mb-1">Promo Code</p>
                            <p className="font-mono font-bold">{promo.code}</p>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => copyToClipboard(promo.code!)}
                          >
                            {copiedCode === promo.code ? (
                              <CheckCircle className="h-4 w-4 text-green-600" />
                            ) : (
                              <Copy className="h-4 w-4" />
                            )}
                          </Button>
                        </div>
                      </div>
                    )}

                    {promo.minimumOrder && (
                      <p className="text-xs text-gray-600">
                        *Minimum order £{promo.minimumOrder.toFixed(2)} required
                      </p>
                    )}

                    <Button className="w-full" variant="outline">
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      Order Now
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {filteredPromotions.length === 0 && (
          <div className="text-center py-12">
            <Gift className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-gray-900 mb-2">
              No promotions available
            </h3>
            <p className="text-gray-600">
              Check back later for new deals and special offers!
            </p>
          </div>
        )}

        {/* Terms & Conditions */}
        <div className="mt-12 bg-white rounded-lg p-6 border">
          <h3 className="text-lg font-semibold mb-4">Terms & Conditions</h3>
          <div className="text-sm text-gray-600 space-y-2">
            <p>• Promotional offers cannot be combined unless stated otherwise</p>
            <p>• Valid for online orders only unless specified</p>
            <p>• Dixy Chicken reserves the right to modify or cancel promotions at any time</p>
            <p>• Some promotions may be franchise-specific</p>
            <p>• Minimum order requirements apply before taxes and fees</p>
            <p>• One promotion code per order</p>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default DailyPromotions;