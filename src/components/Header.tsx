import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, X, Clock, MoreHorizontal, ShoppingCart, Gift, Settings, Menu } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { useFranchise } from "@/lib/franchise-context";
import FranchiseSelector from "@/components/FranchiseSelector";
import CartDrawer from "@/components/CartDrawer";
import dixLogo from "@/assets/logo.jpg";

const Header = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { getItemCount } = useCart();
  const { selectedFranchise } = useFranchise();
  const itemCount = getItemCount();
  
  

  const navigation = [
    { name: "Order Now", href: "/", icon: X },
    { name: "Promotions", href: "/promotions", icon: Gift },
    { name: "About", href: "/about", icon: null },
    { name: "Reorder", href: "/reorder", icon: Clock },
    { name: "Reviews", href: "/reviews", icon: null },
    { name: "Account", href: "/account", icon: null },
    { name: "More", href: "/more", icon: MoreHorizontal },
  ];

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <img 
                src={dixLogo} 
                alt="Dixy Chicken" 
                className="h-14 w-auto object-contain max-w-[120px]" 
              />
            </Link>
          </div>

          {/* Franchise Selector - Desktop */}
          <div className="hidden lg:flex items-center flex-1 justify-center max-w-sm mx-4">
            <FranchiseSelector />
          </div>

          {/* Navigation */}
          <nav className="hidden lg:flex items-center space-x-4">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.href;
              
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center space-x-1 text-sm font-medium transition-colors whitespace-nowrap px-3 py-2 rounded-md ${
                    isActive
                      ? "text-dixy-red bg-dixy-red/10"
                      : "text-dixy-dark hover:text-dixy-red hover:bg-dixy-purple/10"
                  }`}
                >
                  {Icon && <Icon className="h-4 w-4" />}
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right side actions */}
          <div className="flex items-center space-x-3">
            {/* Admin Button - Desktop only */}
            <Button asChild variant="outline" size="sm" className="hidden lg:flex">
              <Link to="/admin" className="flex items-center space-x-1">
                <Settings className="h-4 w-4" />
                <span>Admin</span>
              </Link>
            </Button>
            
            {/* Franchise Selector - Mobile/Tablet */}
            <div className="lg:hidden">
              <FranchiseSelector />
            </div>
            
            {/* Search Button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2"
            >
              <Search className="h-5 w-5" />
            </Button>
            
            {/* Cart Button */}
            <CartDrawer>
              <Button variant="ghost" size="sm" className="relative p-2">
                <ShoppingCart className="h-5 w-5" />
                {itemCount > 0 && (
                  <Badge
                    variant="destructive"
                    className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
                  >
                    {itemCount}
                  </Badge>
                )}
              </Button>
            </CartDrawer>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
        
        {/* Selected Franchise Info Bar */}
        {selectedFranchise && (
          <div className="border-t bg-dixy-purple/10 py-2 px-4">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-4 text-dixy-dark">
                <span className="font-medium">Delivering from: {selectedFranchise.name}</span>
                <span>Est. {selectedFranchise.estimatedDeliveryTime}</span>
                <span>Min. order £{selectedFranchise.minimumOrder.toFixed(2)}</span>
              </div>
              <div className="text-dixy-purple font-medium">
                Delivery: £{selectedFranchise.deliveryFee.toFixed(2)}
              </div>
            </div>
          </div>
        )}

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t bg-white">
            <div className="px-4 py-2 space-y-1">
              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.href;
                
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive
                        ? "text-dixy-red bg-dixy-red/10"
                        : "text-dixy-dark hover:text-dixy-red hover:bg-dixy-purple/10"
                    }`}
                  >
                    {Icon && <Icon className="h-4 w-4" />}
                    <span>{item.name}</span>
                  </Link>
                );
              })}
              {/* Admin link for mobile */}
              <Link
                to="/admin"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  location.pathname === "/admin"
                    ? "text-dixy-red bg-dixy-red/10"
                    : "text-dixy-dark hover:text-dixy-red hover:bg-dixy-purple/10"
                }`}
              >
                <Settings className="h-4 w-4" />
                <span>Admin</span>
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Search Bar */}
      {isSearchOpen && (
        <div className="border-t bg-white p-4">
          <div className="max-w-7xl mx-auto">
            <div className="relative">
              <input
                type="text"
                placeholder="Search menu items..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-dixy-purple focus:border-transparent"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;