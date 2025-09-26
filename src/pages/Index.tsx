import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Gift, X } from "lucide-react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import MenuSidebar from "@/components/MenuSidebar";
import MenuGrid from "@/components/MenuGrid";
import AppDownload from "@/components/AppDownload";
import Footer from "@/components/Footer";
import { menuData, categories } from "@/data/menuData";

const Index = () => {
  const [activeCategory, setActiveCategory] = useState("Pizzas");
  const [showPromoBanner, setShowPromoBanner] = useState(true);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Daily Promotions Banner */}
      {showPromoBanner && (
        <div className="bg-gradient-to-r from-red-600 to-red-700 text-white p-4 relative">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Gift className="h-6 w-6 text-yellow-300" />
              <div>
                <p className="font-bold text-lg">🔥 Daily Deals Available Now!</p>
                <p className="text-sm text-red-100">Save up to 30% on family meals + Free delivery on orders over £15</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button asChild variant="secondary" size="sm" className="bg-yellow-400 hover:bg-yellow-300 text-red-800 font-bold">
                <Link to="/promotions">
                  View All Deals
                </Link>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowPromoBanner(false)}
                className="text-white hover:bg-red-600 p-1"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Pre-order Banner */}
      <div className="bg-yellow-100 border-l-4 border-yellow-500 p-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <p className="text-sm text-yellow-700">
              Accepting Scheduled orders only. Online ordering resumes at 7:00 PM
            </p>
          </div>
        </div>
      </div>
      <HeroSection />
      
      {/* Menu Section */}
      <div className="max-w-7xl mx-auto">
        <div className="flex">
          <MenuSidebar
            categories={categories}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />
          <MenuGrid
            category={activeCategory}
            items={menuData[activeCategory] || []}
          />
        </div>
      </div>
      
      <AppDownload />
      <Footer />
    </div>
  );
};

export default Index;
