import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "@/lib/cart-context";
import { FranchiseProvider } from "@/lib/franchise-context";
import Index from "./pages/Index";
import About from "./pages/About";
import Reviews from "./pages/Reviews";
import Cart from "./pages/Cart";
import ProductDetail from "./pages/ProductDetail";
import Account from "./pages/Account";
import Reorder from "./pages/Reorder";
import More from "./pages/More";
import Checkout from "./pages/Checkout";
import OrderStatus from "./pages/OrderStatus";
import Contact from "./pages/Contact";
import DailyPromotions from "./pages/DailyPromotions";
import AdminDashboard from "./pages/Admin/Dashboard";
import ManageMenu from "./pages/Admin/ManageMenu";
import EnhancedManageMenu from "./pages/Admin/EnhancedManageMenu";
import OrderManagement from "./pages/Admin/OrderManagement";
import AdminSettings from "./pages/Admin/AdminSettings";
import AdminCustomers from "./pages/Admin/Customers";
import AdminAnalytics from "./pages/Admin/Analytics";
import AdminPromotions from "./pages/Admin/Promotions";
import AdminLocations from "./pages/Admin/Locations";
import AdminReports from "./pages/Admin/Reports";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <FranchiseProvider>
      <CartProvider>
        <TooltipProvider>
          <Toaster />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/about" element={<About />} />
              <Route path="/reviews" element={<Reviews />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/account" element={<Account />} />
              <Route path="/reorder" element={<Reorder />} />
              <Route path="/more" element={<More />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/order-status" element={<OrderStatus />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/promotions" element={<DailyPromotions />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/orders" element={<OrderManagement />} />
              <Route path="/admin/menu" element={<ManageMenu />} />
              <Route path="/admin/menu-enhanced" element={<EnhancedManageMenu />} />
              <Route path="/admin/customers" element={<AdminCustomers />} />
              <Route path="/admin/analytics" element={<AdminAnalytics />} />
              <Route path="/admin/promotions" element={<AdminPromotions />} />
              <Route path="/admin/locations" element={<AdminLocations />} />
              <Route path="/admin/reports" element={<AdminReports />} />
              <Route path="/admin/settings" element={<AdminSettings />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </CartProvider>
    </FranchiseProvider>
  </QueryClientProvider>
);

export default App;
