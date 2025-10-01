import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Star, MessageSquare } from "lucide-react";

const Reviews = () => {
  const reviews = [
    {
      name: "Maria",
      rating: 5,
      comment: "",
      platform: "FOODHUB",
    },
    {
      name: "Ashleigh",
      rating: 1,
      comment: "",
      platform: "FOODHUB",
    },
    {
      name: "Ky",
      rating: 5,
      comment: "Stop using plastic with food, read the news",
      platform: "FOODHUB",
    },
    {
      name: "Ky",
      rating: 4,
      comment: "Great chicken, fresh and tasty, don't use plastic for food, specially hot",
      platform: "FOODHUB",
    },
  ];

  const ratingBreakdown = [
    { stars: 5, count: 164 },
    { stars: 4, count: 46 },
    { stars: 3, count: 39 },
    { stars: 2, count: 15 },
    { stars: 1, count: 98 },
  ];

  const totalReviews = ratingBreakdown.reduce((sum, item) => sum + item.count, 0);

  return (
    <div className="min-h-screen bg-dixy-cream">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-dixy-dark mb-2">
              Review of the Dixy Chicken - Westmorland Rd in Newcastle Upon Tyne
            </h1>
            <Button variant="ghost" size="sm" className="text-dixy-purple hover:text-dixy-dark">
              <MessageSquare className="h-4 w-4 mr-1" />
              Info
            </Button>
          </div>
          <Button className="bg-dixy-red hover:bg-red-700 text-white">
            ORDER NOW
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Reviews List */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg p-6">
              <div className="flex items-center mb-6">
                <MessageSquare className="h-5 w-5 mr-2 text-dixy-purple" />
                <h2 className="text-xl font-semibold text-dixy-dark">Reviews</h2>
              </div>

              <div className="space-y-6">
                {reviews.map((review, index) => (
                  <div key={index} className="border-b border-dixy-purple/20 pb-4 last:border-b-0">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-dixy-dark">{review.name}</h3>
                    </div>
                    
                    <div className="flex items-center mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < review.rating
                              ? "text-dixy-gold fill-current"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    
                    {review.comment && (
                      <p className="text-dixy-dark/70 mb-2">{review.comment}</p>
                    )}
                    
                    <div className="text-dixy-red text-sm font-semibold">
                      {review.platform}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Customer Service Links */}
            <div className="bg-white rounded-lg p-6 mt-8">
              <h3 className="text-lg font-semibold text-dixy-red mb-4">
                Customer Service
              </h3>
              <nav className="space-y-2">
                {[
                  "Order Now",
                  "Reviews", 
                  "Contact Us",
                  "Foodhub For Business",
                  "Terms and Conditions",
                  "Terms of use",
                  "Privacy Policy",
                  "Allergy Information",
                  "Unsubscribe",
                  "Cookies Policy"
                ].map((link) => (
                  <a
                    key={link}
                    href="#"
                    className="block text-dixy-dark/70 hover:text-dixy-red text-sm"
                  >
                    {link}
                  </a>
                ))}
              </nav>
            </div>
          </div>

          {/* Rating Summary */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg p-6">
              <div className="text-center mb-6">
                <div className="text-6xl font-bold text-dixy-dark mb-2">3.5</div>
                <div className="text-sm text-dixy-dark/60 mb-1">({totalReviews} Reviews)</div>
                <div className="text-dixy-purple font-semibold">Highly Recommended</div>
              </div>

              <div className="mb-6">
                <h3 className="font-semibold mb-4 text-dixy-dark">Sort by</h3>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input type="radio" name="filter" className="mr-2 accent-dixy-purple" defaultChecked />
                    <span className="text-sm text-dixy-dark">All</span>
                  </label>
                  {ratingBreakdown.map((item) => (
                    <label key={item.stars} className="flex items-center justify-between">
                      <div className="flex items-center">
                        <input type="radio" name="filter" className="mr-2 accent-dixy-purple" />
                        <div className="flex items-center">
                          {[...Array(item.stars)].map((_, i) => (
                            <Star key={i} className="h-3 w-3 text-dixy-gold fill-current" />
                          ))}
                        </div>
                      </div>
                      <span className="text-sm text-dixy-dark/60">({item.count})</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
          {/* App Download */}
          <div className="bg-white rounded-lg p-6">
            <h3 className="font-semibold mb-4 text-dixy-dark">
              Download our App to<br />
              Get Exclusive Discounts!
            </h3>
            <div className="space-y-3">
              <img
                src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                alt="Download on App Store"
                className="h-10"
              />
              <img
                src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png"
                alt="Get it on Google Play"
                className="h-10"
              />
            </div>
          </div>

          {/* Language & Hygiene */}
          <div className="bg-white rounded-lg p-6">
            <div className="mb-4">
              <select className="border rounded px-3 py-2 text-sm">
                <option>🇬🇧 EN-GB</option>
              </select>
            </div>
            
            <div className="bg-dixy-gold rounded-lg p-4">
              <div className="text-center">
                <div className="text-sm font-medium text-dixy-dark">Food Hygiene Rating</div>
                <div className="text-xs text-dixy-dark/80">Last Inspection: 04 Jun 2025</div>
                <div className="flex justify-center space-x-1 mt-2">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <div
                      key={num}
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        num === 5
                          ? "bg-dixy-purple text-white"
                          : "bg-gray-300 text-gray-600"
                      }`}
                    >
                      {num}
                    </div>
                  ))}
                </div>
                <div className="text-xs mt-1 text-dixy-dark font-semibold">VERY GOOD</div>
              </div>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="bg-white rounded-lg p-6">
            <h3 className="text-sm font-medium text-dixy-dark mb-4">
              Verified by
            </h3>
            <div className="flex space-x-2">
              <div className="bg-dixy-purple text-white px-2 py-1 text-xs rounded">
                VISA
              </div>
              <div className="bg-dixy-red text-white px-2 py-1 text-xs rounded">
                MASTERCARD
              </div>
              <div className="bg-dixy-purple text-white px-2 py-1 text-xs rounded">
                VISA
              </div>
            </div>
          </div>
        </div>
      </div>

      
      
    </div>
  );
};

export default Reviews;