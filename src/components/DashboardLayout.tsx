import { ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import { 
  ArrowLeft, 
  User, 
  LogOut,
  Store,
  Package,
  BarChart3,
  Warehouse,
  ShoppingCart,
  FileText,
  Users,
  ShoppingBag
} from "lucide-react";

interface DashboardLayoutProps {
  children: ReactNode;
  title: string;
  currentPage: string;
}

const DashboardLayout = ({ children, title, currentPage }: DashboardLayoutProps) => {
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();

  if (!isAuthenticated || !user) {
    navigate('/');
    return null;
  }

  const vendorMenuItems = [
    { id: 'profil', label: 'Profil', icon: User, path: '/vendor/profil' },
    { id: 'produits', label: 'Mes Produits', icon: Package, path: '/vendor/produits' },
    { id: 'statistiques', label: 'Statistiques', icon: BarChart3, path: '/vendor/statistiques' },
    { id: 'stock', label: 'Gestion du Stock', icon: Warehouse, path: '/vendor/stock' },
    { id: 'commandes', label: 'Commandes', icon: ShoppingCart, path: '/vendor/commandes' },
    { id: 'factures', label: 'Factures', icon: FileText, path: '/vendor/factures' },
  ];

  const buyerMenuItems = [
    { id: 'profil', label: 'Profil', icon: User, path: '/buyer/profil' },
    { id: 'commandes', label: 'Mes Commandes', icon: ShoppingBag, path: '/buyer/commandes' },
    { id: 'marketplace', label: 'Marketplace', icon: Store, path: '/buyer/marketplace' },
    { id: 'factures', label: 'Mes Factures', icon: FileText, path: '/buyer/factures' },
  ];

  const menuItems = user.type === 'seller' ? vendorMenuItems : buyerMenuItems;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-yellow-50">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-sm border-b sticky top-0 z-50 shadow-soft">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate('/')}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Accueil
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary-light rounded-lg flex items-center justify-center shadow-medium">
                  {user.type === 'seller' ? <Store className="h-5 w-5 text-white" /> : <Users className="h-5 w-5 text-white" />}
                </div>
                <div>
                  <h1 className="text-xl font-bold text-foreground">
                    Dashboard {user.type === 'seller' ? 'Vendeur' : 'Acheteur'}
                  </h1>
                  <p className="text-sm text-muted-foreground">{title}</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm font-medium text-foreground">{user.name}</p>
                <p className="text-xs text-muted-foreground">{user.type === 'seller' ? 'Vendeur' : 'Acheteur'}</p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
              >
                <LogOut className="h-4 w-4" />
                Se déconnecter
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <h2 className="font-semibold text-lg mb-4 text-foreground">Navigation</h2>
                <nav className="space-y-2">
                  {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = currentPage === item.id;
                    return (
                      <Button
                        key={item.id}
                        variant={isActive ? "default" : "ghost"}
                        className={`w-full justify-start gap-3 ${
                          isActive 
                            ? 'bg-gradient-to-r from-primary to-primary-light text-white shadow-medium' 
                            : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                        }`}
                        onClick={() => navigate(item.path)}
                      >
                        <Icon className="h-4 w-4" />
                        {item.label}
                      </Button>
                    );
                  })}
                </nav>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
