import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProductsProvider } from "@/contexts/ProductsContext";
import { CartProvider } from "@/contexts/CartContext";
import Index from "./pages/Index";
import Acheter from "./pages/Acheter";
import Vendre from "./pages/Vendre";
import ContactVendeur from "./pages/ContactVendeur";
import Tracabilite from "./pages/Tracabilite";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

// Vendor Dashboard Pages
import VendorProfil from "./pages/vendor/VendorProfil";
import VendorProduits from "./pages/vendor/VendorProduits";
import VendorStatistiques from "./pages/vendor/VendorStatistiques";
import VendorStock from "./pages/vendor/VendorStock";
import VendorCommandes from "./pages/vendor/VendorCommandes";
import VendorFactures from "./pages/vendor/VendorFactures";

// Buyer Dashboard Pages
import BuyerMarketplace from "./pages/buyer/BuyerMarketplace";
import BuyerCommandes from "./pages/buyer/BuyerCommandes";
import BuyerFactures from "./pages/buyer/BuyerFactures";
import BuyerProfil from "./pages/buyer/BuyerProfil";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <ProductsProvider>
          <CartProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/acheter" element={<Acheter />} />
              <Route path="/vendre" element={<Vendre />} />
              <Route path="/contact-vendeur/:productId" element={<ContactVendeur />} />
              <Route path="/trace/:productId" element={<Tracabilite />} />
              <Route path="/profile" element={<Profile />} />
              
              {/* Vendor Dashboard Routes */}
              <Route path="/vendor/profil" element={<VendorProfil />} />
              <Route path="/vendor/produits" element={<VendorProduits />} />
              <Route path="/vendor/statistiques" element={<VendorStatistiques />} />
              <Route path="/vendor/stock" element={<VendorStock />} />
              <Route path="/vendor/commandes" element={<VendorCommandes />} />
              <Route path="/vendor/factures" element={<VendorFactures />} />
              
              {/* Buyer Dashboard Routes */}
              <Route path="/buyer/marketplace" element={<BuyerMarketplace />} />
              <Route path="/buyer/commandes" element={<BuyerCommandes />} />
              <Route path="/buyer/factures" element={<BuyerFactures />} />
              <Route path="/buyer/profil" element={<BuyerProfil />} />
              
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
            </BrowserRouter>
          </CartProvider>
        </ProductsProvider>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
