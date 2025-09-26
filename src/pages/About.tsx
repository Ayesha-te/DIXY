import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Utensils, Clock, Shield } from "lucide-react";
import chickenWings from "@/assets/chicken-wings.jpg";
import veggieBurger from "@/assets/veggie-burger.jpg";

const About = () => {
  const features = [
    {
      icon: Utensils,
      title: "Find Your Feast",
      description: "Explore the diverse cuisine and quick bites served at Dixy Chicken",
    },
    {
      icon: Clock,
      title: "Secure Payment",
      description: "Secure & efficient with online payment, no need to worry.",
    },
    {
      icon: Shield,
      title: "Doorstep Bite",
      description: "Quick & easy food ordering, delivery at your doorstep.",
    },
  ];

  const menuItems = [
    { name: "Veggie Burger", image: veggieBurger },
    { name: "Chicken Wrap", image: chickenWings },
    { name: "Chicken Strips", image: chickenWings },
    { name: "Boneless Bucket", image: chickenWings },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <div className="bg-black text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-4">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-2" />
                <span className="text-green-400 text-sm">Your Favourite Flavours!</span>
              </div>
              <h1 className="text-5xl font-bold mb-6">
                Fast, Fresh &<br />
                Full Of Flavour
              </h1>
              <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3">
                Order Now
              </Button>
            </div>
            <div className="relative">
              <img
                src={chickenWings}
                alt="Dixy Chicken Food"
                className="rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="text-center">
                  <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-8 w-8 text-red-600" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Takeaway Experience */}
      <div className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">The Ultimate Takeaway Experience</h2>
          <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 mb-8">
            Order Now
          </Button>
          
          <div className="bg-white rounded-full py-4 px-8 inline-flex items-center shadow-lg">
            <span className="text-lg font-semibold mr-4">Collect from Delivery by Dixy Chicken</span>
            <Button className="bg-green-600 hover:bg-green-700 text-white rounded-full px-6 py-2">
              Order Online
            </Button>
          </div>
        </div>
      </div>

      {/* Menu Showcase */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {menuItems.map((item, index) => (
              <div key={index} className="text-center">
                <div className="relative mb-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded-full mx-auto"
                  />
                  <div className="absolute -top-2 -right-2 bg-red-600 text-white w-8 h-8 rounded-full flex items-center justify-center">
                    <span className="text-sm">+</span>
                  </div>
                </div>
                <h3 className="font-semibold">{item.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* App Section */}
      <div className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">Our Applications</h2>
              <p className="text-gray-600 mb-6">Download Our App And Order Easily</p>
              <div className="flex justify-center space-x-4">
                <img
                  src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                  alt="Download on App Store"
                  className="h-12"
                />
                <img
                  src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png"
                  alt="Get it on Google Play"
                  className="h-12"
                />
              </div>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500"
                alt="Mobile App"
                className="rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>

      {/* About Us */}
      <div className="py-16 bg-red-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="bg-red-700 rounded-full p-12">
              <h2 className="text-3xl font-bold mb-6">About Us</h2>
              <p className="mb-6">
                We are Dixy Chicken, committed to serving the finest quality chicken and fast food. 
                Our journey began with a simple mission: to provide delicious, fresh food that brings 
                people together. From our carefully sourced ingredients to our expertly crafted recipes, 
                every meal is prepared with passion and attention to detail.
              </p>
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-red-600">
                Read More
              </Button>
            </div>
            <div>
              <img
                src={veggieBurger}
                alt="About Dixy Chicken"
                className="rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Our Menu */}
      <div className="py-16 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-12">Our Menu</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="relative mb-4">
                <img
                  src={chickenWings}
                  alt="Wings"
                  className="w-32 h-32 object-cover rounded-full mx-auto"
                />
                <div className="absolute bottom-0 right-1/2 transform translate-x-1/2 translate-y-1/2 bg-white text-black w-10 h-10 rounded-full flex items-center justify-center">
                  <span className="text-sm">→</span>
                </div>
              </div>
              <h3 className="text-xl font-semibold">Wings</h3>
            </div>
            <div className="text-center">
              <div className="relative mb-4">
                <img
                  src={veggieBurger}
                  alt="Paninis"
                  className="w-32 h-32 object-cover rounded-full mx-auto"
                />
                <div className="absolute bottom-0 right-1/2 transform translate-x-1/2 translate-y-1/2 bg-white text-black w-10 h-10 rounded-full flex items-center justify-center">
                  <span className="text-sm">→</span>
                </div>
              </div>
              <h3 className="text-xl font-semibold">Paninis</h3>
            </div>
            <div className="text-center">
              <div className="relative mb-4">
                <img
                  src={chickenWings}
                  alt="Rice"
                  className="w-32 h-32 object-cover rounded-full mx-auto"
                />
                <div className="absolute bottom-0 right-1/2 transform translate-x-1/2 translate-y-1/2 bg-white text-black w-10 h-10 rounded-full flex items-center justify-center">
                  <span className="text-sm">→</span>
                </div>
              </div>
              <h3 className="text-xl font-semibold">Rice</h3>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default About;