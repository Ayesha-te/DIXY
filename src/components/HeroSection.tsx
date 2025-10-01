import { Button } from "@/components/ui/button";
import { MapPin, Star, Car, Calendar, Users, ShoppingBag } from "lucide-react";
import heroBackground from "@/assets/hero-background.jpg";

const HeroSection = () => {
  return (
    <div
      className="relative min-h-[80vh] bg-cover bg-center"
      style={{ backgroundImage: `url(${heroBackground})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="relative z-10 flex justify-center px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl p-6 max-w-2xl w-full shadow-lg mt-20">
          {/* Title */}
          <h1 className="text-2xl font-bold text-dixy-dark mb-2">
            Dixy Chicken - Westmorland Rd
          </h1>

          {/* Address */}
          <div className="flex items-center text-dixy-dark/70 mb-3">
            <MapPin className="h-4 w-4 mr-1 text-dixy-purple" />
            <span className="text-sm">20 Westmorland Rd, Newcastle Upon Tyne</span>
          </div>

          {/* Rating + Info */}
          <div className="flex items-center mb-6">
            <div className="flex items-center">
              <Star className="h-4 w-4 text-dixy-gold fill-current" />
              <span className="text-lg font-semibold ml-1 text-dixy-dark">3.5</span>
              <span className="text-dixy-dark/60 text-sm ml-1">(300+)</span>
            </div>
            <Button variant="ghost" size="sm" className="ml-auto text-dixy-purple hover:text-dixy-dark">
              Info
            </Button>
          </div>

          {/* Service Options */}
          <div className="flex flex-wrap gap-3 mb-6">
            <div className="flex items-center px-4 py-2 border rounded-full bg-gray-100 cursor-pointer">
              <Car className="h-5 w-5 mr-2" />
              <div>
                <div className="font-medium text-sm">Delivery</div>
                <div className="text-xs text-gray-500">Pre-order</div>
              </div>
            </div>

            <div className="flex items-center px-4 py-2 border rounded-full cursor-pointer">
              <ShoppingBag className="h-5 w-5 mr-2" />
              <div>
                <div className="font-medium text-sm">Pickup</div>
                <div className="text-xs text-gray-500">Pre-order</div>
              </div>
            </div>

            <div className="flex items-center px-4 py-2 border rounded-full cursor-pointer">
              <Calendar className="h-5 w-5 mr-2" />
              <div className="font-medium text-sm">Schedule</div>
            </div>

            <div className="flex items-center px-4 py-2 border rounded-full cursor-pointer">
              <Users className="h-5 w-5 mr-2" />
              <div className="font-medium text-sm">Group Order</div>
            </div>
          </div>

          {/* Notice */}
          <div className="bg-yellow-100 border border-yellow-300 rounded-lg p-3 flex items-center">
            <div className="bg-blue-500 text-white text-xs px-2 py-1 rounded mr-2">
              PRE-ORDER
            </div>
            <div className="text-sm text-gray-700">
              Accepting Scheduled orders only. Online ordering resumes at 7:00 PM
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
