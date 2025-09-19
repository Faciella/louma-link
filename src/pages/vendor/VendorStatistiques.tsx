import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, TrendingUp, TrendingDown, DollarSign, Package, Users, Eye } from "lucide-react";

const VendorStatistiques = () => {
  return (
    <DashboardLayout title="Statistiques" currentPage="statistiques">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-2xl font-bold text-foreground">Statistiques de Vente</h2>
          <p className="text-muted-foreground">Analysez vos performances commerciales</p>
        </div>

        {/* Key Metrics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Revenus ce mois</p>
                  <p className="text-2xl font-bold text-foreground">245,000 FCFA</p>
                  <p className="text-xs text-green-600 flex items-center gap-1">
                    <TrendingUp className="h-3 w-3" />
                    +12% vs mois dernier
                  </p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                  <DollarSign className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Commandes</p>
                  <p className="text-2xl font-bold text-foreground">24</p>
                  <p className="text-xs text-green-600 flex items-center gap-1">
                    <TrendingUp className="h-3 w-3" />
                    +8% vs mois dernier
                  </p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                  <Package className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Nouveaux clients</p>
                  <p className="text-2xl font-bold text-foreground">18</p>
                  <p className="text-xs text-red-600 flex items-center gap-1">
                    <TrendingDown className="h-3 w-3" />
                    -3% vs mois dernier
                  </p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <Users className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Vues produits</p>
                  <p className="text-2xl font-bold text-foreground">1,234</p>
                  <p className="text-xs text-green-600 flex items-center gap-1">
                    <TrendingUp className="h-3 w-3" />
                    +25% vs mois dernier
                  </p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                  <Eye className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Ventes par Catégorie
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Céréales</span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-2 bg-gray-200 rounded-full">
                      <div className="w-16 h-2 bg-green-500 rounded-full"></div>
                    </div>
                    <span className="text-sm font-medium">67%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Légumes</span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-2 bg-gray-200 rounded-full">
                      <div className="w-12 h-2 bg-blue-500 rounded-full"></div>
                    </div>
                    <span className="text-sm font-medium">50%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Fruits</span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-2 bg-gray-200 rounded-full">
                      <div className="w-8 h-2 bg-orange-500 rounded-full"></div>
                    </div>
                    <span className="text-sm font-medium">33%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Bétail</span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-2 bg-gray-200 rounded-full">
                      <div className="w-6 h-2 bg-purple-500 rounded-full"></div>
                    </div>
                    <span className="text-sm font-medium">25%</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Évolution des Ventes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                  <div>
                    <p className="font-medium">Janvier 2025</p>
                    <p className="text-sm text-muted-foreground">18 commandes</p>
                  </div>
                  <p className="font-bold text-green-600">180,000 FCFA</p>
                </div>
                <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                  <div>
                    <p className="font-medium">Février 2025</p>
                    <p className="text-sm text-muted-foreground">22 commandes</p>
                  </div>
                  <p className="font-bold text-blue-600">220,000 FCFA</p>
                </div>
                <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                  <div>
                    <p className="font-medium">Mars 2025</p>
                    <p className="text-sm text-muted-foreground">24 commandes</p>
                  </div>
                  <p className="font-bold text-purple-600">245,000 FCFA</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Top Products */}
        <Card>
          <CardHeader>
            <CardTitle>Produits les plus vendus</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center text-white font-bold">1</div>
                  <div>
                    <p className="font-medium">Riz local premium</p>
                    <p className="text-sm text-muted-foreground">Céréales • 450 FCFA/kg</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold">12 ventes</p>
                  <p className="text-sm text-muted-foreground">54,000 FCFA</p>
                </div>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-white font-bold">2</div>
                  <div>
                    <p className="font-medium">Tomates fraîches</p>
                    <p className="text-sm text-muted-foreground">Légumes • 300 FCFA/kg</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold">8 ventes</p>
                  <p className="text-sm text-muted-foreground">24,000 FCFA</p>
                </div>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center text-white font-bold">3</div>
                  <div>
                    <p className="font-medium">Mil doré</p>
                    <p className="text-sm text-muted-foreground">Céréales • 400 FCFA/kg</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold">6 ventes</p>
                  <p className="text-sm text-muted-foreground">24,000 FCFA</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default VendorStatistiques;
