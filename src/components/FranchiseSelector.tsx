import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { MapPin, Clock, Phone, Truck, Store, Star } from 'lucide-react';
import { useFranchise } from '@/lib/franchise-context';
import { useToast } from '@/hooks/use-toast';

interface FranchiseSelectorProps {
  onFranchiseSelected?: () => void;
}

const FranchiseSelector: React.FC<FranchiseSelectorProps> = ({ onFranchiseSelected }) => {
  const { 
    selectedFranchise, 
    setSelectedFranchise, 
    availableFranchises, 
    getFranchiseByPostcode,
    isPostcodeSupported
  } = useFranchise();
  
  const location = useLocation();
  const [postcode, setPostcode] = useState('');
  const [postcodeError, setPostcodeError] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  // Auto-open logic: only on homepage, only if no franchise selected, and user hasn't dismissed before
  useEffect(() => {
    const isHomepage = location.pathname === '/';
    const hasBeenDismissed = localStorage.getItem('franchiseSelectorDismissed') === 'true';
    
    if (isHomepage && !selectedFranchise && !hasBeenDismissed) {
      setIsOpen(true);
    }
  }, [location.pathname, selectedFranchise]);

  const handlePostcodeCheck = () => {
    if (!postcode.trim()) {
      setPostcodeError('Please enter a postcode');
      return;
    }

    const franchise = getFranchiseByPostcode(postcode);
    
    if (franchise) {
      setSelectedFranchise(franchise);
      setPostcodeError('');
      setIsOpen(false);
      localStorage.setItem('franchiseSelectorDismissed', 'true');
      toast({
        title: "Franchise Selected",
        description: `Delivering from ${franchise.name}`
      });
      onFranchiseSelected?.();
    } else {
      setPostcodeError('Sorry, we don\'t deliver to this postcode yet.');
    }
  };

  const handleFranchiseSelect = (franchise: any) => {
    setSelectedFranchise(franchise);
    setIsOpen(false);
    localStorage.setItem('franchiseSelectorDismissed', 'true');
    toast({
      title: "Franchise Selected",
      description: `Selected ${franchise.name}`
    });
    onFranchiseSelected?.();
  };

  const formatPostcode = (pc: string) => {
    const cleaned = pc.replace(/\s+/g, '').toUpperCase();
    if (cleaned.length <= 3) return cleaned;
    return `${cleaned.slice(0, -3)} ${cleaned.slice(-3)}`;
  };

  const handleDialogChange = (open: boolean) => {
    setIsOpen(open);
    // If user closes dialog without selecting, remember dismissal
    if (!open && !selectedFranchise) {
      localStorage.setItem('franchiseSelectorDismissed', 'true');
    }
  };

  const handleManualOpen = () => {
    // Clear dismissal when manually opening
    localStorage.removeItem('franchiseSelectorDismissed');
    setIsOpen(true);
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleDialogChange}>
      <DialogTrigger asChild>
        <div onClick={handleManualOpen}>
          {selectedFranchise ? (
            <Button variant="outline" className="max-w-xs truncate">
              <MapPin className="h-4 w-4 mr-2" />
              {selectedFranchise.name}
            </Button>
          ) : (
            <Button>
              <MapPin className="h-4 w-4 mr-2" />
              Select Location
            </Button>
          )}
        </div>
      </DialogTrigger>
      
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Choose Your Dixy Chicken Location</DialogTitle>
          <DialogDescription>
            Select a franchise location or enter your postcode to find the nearest one
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Postcode Lookup */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Find by Postcode</CardTitle>
              <CardDescription>Enter your postcode to find your nearest Dixy Chicken</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="flex-1">
                    <Label htmlFor="postcode">Your Postcode</Label>
                    <Input
                      id="postcode"
                      placeholder="e.g., NE1 5JE"
                      value={postcode}
                      onChange={(e) => {
                        const formatted = formatPostcode(e.target.value);
                        setPostcode(formatted);
                        setPostcodeError('');
                      }}
                      className={postcodeError ? 'border-red-500' : ''}
                    />
                    {postcodeError && (
                      <p className="text-sm text-red-500 mt-1">{postcodeError}</p>
                    )}
                  </div>
                  <div className="flex items-end">
                    <Button onClick={handlePostcodeCheck}>
                      Find Location
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Available Franchises */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Or Choose from Our Locations</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {availableFranchises.map((franchise) => (
                <Card 
                  key={franchise.id} 
                  className={`cursor-pointer transition-all hover:shadow-lg ${
                    selectedFranchise?.id === franchise.id ? 'ring-2 ring-primary' : ''
                  }`}
                  onClick={() => handleFranchiseSelect(franchise)}
                >
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-base">{franchise.name}</CardTitle>
                        <CardDescription className="text-sm mt-1">
                          {franchise.address}
                        </CardDescription>
                      </div>
                      {franchise.isOpen && (
                        <Badge variant="secondary" className="bg-green-100 text-green-800">
                          Open
                        </Badge>
                      )}
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-3">
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3 text-gray-500" />
                        <span className="text-gray-600">{franchise.estimatedDeliveryTime}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Truck className="h-3 w-3 text-gray-500" />
                        <span className="text-gray-600">£{franchise.deliveryFee.toFixed(2)} delivery</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 text-sm">
                      <Phone className="h-3 w-3 text-gray-500" />
                      <span className="text-gray-600">{franchise.phone}</span>
                    </div>

                    <div className="space-y-2">
                      <p className="text-sm font-medium text-gray-700">Delivery Areas:</p>
                      <div className="flex flex-wrap gap-1">
                        {franchise.deliveryAreas.map((area) => (
                          <Badge key={area} variant="outline" className="text-xs">
                            {area}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <p className="text-sm font-medium text-gray-700">Features:</p>
                      <div className="flex flex-wrap gap-1">
                        {franchise.features.map((feature) => (
                          <Badge key={feature} variant="secondary" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 border-t">
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-600">Min. order: £{franchise.minimumOrder.toFixed(2)}</span>
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          <span className="text-gray-600">4.5</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Delivery Info */}
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <Store className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-blue-900">Delivery Information</h4>
                  <p className="text-sm text-blue-700 mt-1">
                    We deliver fresh, hot food to your door. Each location has its own delivery areas, 
                    minimum order requirements, and delivery fees. Check the details above to find 
                    the best option for your location.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default FranchiseSelector;