import { Link } from "react-router-dom";

const Footer = () => {
  const customerServiceLinks = [
    { name: "Order Now", href: "/" },
    { name: "Reviews", href: "/reviews" },
    { name: "Contact Us", href: "/contact" },
    { name: "Foodhub For Business", href: "/business" },
    { name: "Terms and Conditions", href: "/terms" },
    { name: "Terms of use", href: "/terms-of-use" },
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Allergy Information", href: "/allergy" },
    { name: "Unsubscribe", href: "/unsubscribe" },
    { name: "Cookies Policy", href: "/cookies" },
  ];

  return (
    <footer className="bg-gray-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Customer Service */}
          <div className="bg-white rounded-lg p-6">
            <h3 className="text-lg font-semibold text-red-600 mb-4">
              Customer Service
            </h3>
            <nav className="space-y-2">
              {customerServiceLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="block text-gray-600 hover:text-red-600 text-sm"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* App Downloads */}
          <div className="bg-white rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Download our App to Get Exclusive Discounts!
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

          {/* Food Hygiene Rating */}
          <div className="bg-white rounded-lg p-6">
            <div className="text-center">
              <div className="bg-yellow-400 rounded-lg p-4 mb-2">
                <div className="text-sm font-medium">Food Hygiene Rating</div>
                <div className="text-xs">Last Inspection: 04 Jun 2025</div>
                <div className="flex justify-center space-x-1 mt-2">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <div
                      key={num}
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        num === 5
                          ? "bg-green-600 text-white"
                          : "bg-gray-300 text-gray-600"
                      }`}
                    >
                      {num}
                    </div>
                  ))}
                </div>
                <div className="text-xs mt-1">VERY GOOD</div>
              </div>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="bg-white rounded-lg p-6">
            <h3 className="text-sm font-medium text-gray-900 mb-4">
              Verified by
            </h3>
            <div className="flex space-x-2">
              <div className="bg-blue-600 text-white px-2 py-1 text-xs rounded">
                VISA
              </div>
              <div className="bg-blue-600 text-white px-2 py-1 text-xs rounded">
                VISA
              </div>
              <div className="bg-red-600 text-white px-2 py-1 text-xs rounded">
                MASTERCARD
              </div>
              <div className="bg-blue-800 text-white px-2 py-1 text-xs rounded">
                VISA
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 pt-4 border-t text-left">
  <div className="text-gray-500 text-sm mb-2">Powered by</div>
  <div className="text-red-600 font-bold text-lg">FOODHUB</div>
</div>

      </div>
    </footer>
  );
};

export default Footer;