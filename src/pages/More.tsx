import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail, MapPin, FileText, Shield, Cookie, Gift } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const More = () => {
  const links = [
    {
      title: "Daily Promotions",
      description: "Special offers and daily deals",
      href: "/promotions",
      icon: Gift,
    },
    {
      title: "Contact Us",
      description: "Get in touch with our team",
      href: "/contact",
      icon: Phone,
    },
    {
      title: "About Us",
      description: "Learn more about Dixy Chicken",
      href: "/about",
      icon: MapPin,
    },
    {
      title: "Terms and Conditions",
      description: "Read our terms of service",
      href: "/terms",
      icon: FileText,
    },
    {
      title: "Privacy Policy",
      description: "How we protect your data",
      href: "/privacy",
      icon: Shield,
    },
    {
      title: "Cookie Policy",
      description: "Information about cookies",
      href: "/cookies",
      icon: Cookie,
    },
    {
      title: "Allergy Information",
      description: "Important allergy details",
      href: "/allergy",
      icon: Shield,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="max-w-4xl mx-auto p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">More</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <Link key={link.href} to={link.href}>
                <Card className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <Icon className="h-8 w-8 text-red-600" />
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          {link.title}
                        </h3>
                        <p className="text-gray-600">{link.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>

        <div className="mt-8">
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-4">Food Hygiene Rating</h3>
              <div className="flex items-center space-x-4">
                <div className="text-2xl font-bold text-green-600">5</div>
                <div>
                  <p className="font-medium">Excellent</p>
                  <p className="text-sm text-gray-600">Last Inspection: 04 Jun 2025</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default More;