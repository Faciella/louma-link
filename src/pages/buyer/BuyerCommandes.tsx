import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingBag, Clock, CheckCircle, Truck, Star, Eye } from "lucide-react";

const BuyerCommandes = () => {
  const orders = [
    {
      id: "CMD-001",
      vendorName: "Amadou Diallo",
      vendorBusiness: "Ferme Bio Thiès",
      vendorPhone: "+221 77 123 45 67",
      product: "Riz local premium",
      quantity: "50 kg",
      unitPrice: "450 FCFA/kg",
      totalAmount: "22,500 FCFA",
      status: "delivered",
      orderDate: "2025-03-15",
      deliveryDate: "2025-03-18",
      rating: 5
    },
    {
      id: "CMD-002",
      vendorName: "Fatou Seck",
      vendorBusiness: "Jardins de Niayes",
      vendorPhone: "+221 76 987 65 43",
      product: "Tomates fraîches",
      quantity: "25 kg",
      unitPrice: "300 FCFA/kg",
      totalAmount: "7,500 FCFA",
      status: "in_transit",
      orderDate: "2025-03-19",
      deliveryDate: "2025-03-21",
      rating: null
    },
    {
      id: "CMD-003",
      vendorName: "Moussa Ba",
      vendorBusiness: "Élevage Casamance",
      vendorPhone: "+221 78 456 78 90",
      product: "Mil doré",
      quantity: "30 kg",
      unitPrice: "400 FCFA/kg",
      totalAmount: "12,000 FCFA",
      status: "confirmed",
      orderDate: "2025-03-20",
      deliveryDate: "2025-03-23",
      rating: null
    },
    {
      id: "CMD-004",
      vendorName: "Aïssatou Diop",
      vendorBusiness: "Fruits de Podor",
      vendorPhone: "+221 77 654 32 10",
      product: "Mangues",
      quantity: "15 kg",
      unitPrice: "800 FCFA/kg",
      totalAmount: "12,000 FCFA",
      status: "pending",
      orderDate: "2025-03-21",
      deliveryDate: "2025-03-24",
      rating: null
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-700';
      case 'confirmed': return 'bg-blue-100 text-blue-700';
      case 'in_transit': return 'bg-purple-100 text-purple-700';
      case 'delivered': return 'bg-green-100 text-green-700';
      case 'cancelled': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending': return 'En attente';
      case 'confirmed': return 'Confirmée';
      case 'in_transit': return 'En livraison';
      case 'delivered': return 'Livrée';
      case 'cancelled': return 'Annulée';
      default: return status;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return Clock;
      case 'confirmed': return CheckCircle;
      case 'in_transit': return Truck;
      case 'delivered': return CheckCircle;
      case 'cancelled': return Clock;
      default: return Clock;
    }
  };

  const pendingOrders = orders.filter(order => order.status === 'pending').length;
  const confirmedOrders = orders.filter(order => order.status === 'confirmed').length;
  const inTransitOrders = orders.filter(order => order.status === 'in_transit').length;
  const deliveredOrders = orders.filter(order => order.status === 'delivered').length;

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <DashboardLayout title="Mes Commandes" currentPage="commandes">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-2xl font-bold text-foreground">Mes Commandes</h2>
          <p className="text-muted-foreground">Suivez l'état de vos commandes et évaluez vos achats</p>
        </div>

        {/* Orders Overview */}
        <div className="grid md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">En attente</p>
                  <p className="text-2xl font-bold text-yellow-600">{pendingOrders}</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl flex items-center justify-center">
                  <Clock className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Confirmées</p>
                  <p className="text-2xl font-bold text-blue-600">{confirmedOrders}</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">En livraison</p>
                  <p className="text-2xl font-bold text-purple-600">{inTransitOrders}</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <Truck className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Livrées</p>
                  <p className="text-2xl font-bold text-green-600">{deliveredOrders}</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                  <ShoppingBag className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Orders Sections */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Commandes en cours */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-yellow-500" />
                Commandes en cours
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {orders.filter(order => ['pending', 'confirmed', 'in_transit'].includes(order.status)).map((order) => {
                  const StatusIcon = getStatusIcon(order.status);
                  return (
                    <div key={order.id} className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl flex items-center justify-center">
                          <StatusIcon className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-sm">{order.id}</h3>
                            <Badge className={getStatusColor(order.status)}>
                              {getStatusText(order.status)}
                            </Badge>
                          </div>
                          <p className="text-sm font-medium">{order.product}</p>
                          <p className="text-xs text-muted-foreground">{order.vendorName}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-primary">{order.totalAmount}</p>
                        <p className="text-xs text-muted-foreground">Livraison: {new Date(order.deliveryDate).toLocaleDateString('fr-FR')}</p>
                      </div>
                    </div>
                  );
                })}
                {orders.filter(order => ['pending', 'confirmed', 'in_transit'].includes(order.status)).length === 0 && (
                  <div className="text-center py-8">
                    <Clock className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Aucune commande en cours</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Commandes terminées */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                Commandes terminées
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {orders.filter(order => ['delivered', 'cancelled'].includes(order.status)).map((order) => {
                  const StatusIcon = getStatusIcon(order.status);
                  return (
                    <div key={order.id} className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                          <StatusIcon className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-sm">{order.id}</h3>
                            <Badge className={getStatusColor(order.status)}>
                              {getStatusText(order.status)}
                            </Badge>
                          </div>
                          <p className="text-sm font-medium">{order.product}</p>
                          <p className="text-xs text-muted-foreground">{order.vendorName}</p>
                          {order.rating && (
                            <div className="flex items-center gap-1 mt-1">
                              {renderStars(order.rating)}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-primary">{order.totalAmount}</p>
                        <p className="text-xs text-muted-foreground">Livrée: {new Date(order.deliveryDate).toLocaleDateString('fr-FR')}</p>
                        {order.status === 'delivered' && !order.rating && (
                          <Button size="sm" variant="outline" className="mt-1">
                            <Star className="h-3 w-3 mr-1" />
                            Noter
                          </Button>
                        )}
                      </div>
                    </div>
                  );
                })}
                {orders.filter(order => ['delivered', 'cancelled'].includes(order.status)).length === 0 && (
                  <div className="text-center py-8">
                    <CheckCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Aucune commande terminée</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* All Orders List */}
        <Card>
          <CardHeader>
            <CardTitle>Toutes les Commandes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {orders.map((order) => {
                const StatusIcon = getStatusIcon(order.status);
                return (
                  <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-light rounded-xl flex items-center justify-center">
                        <StatusIcon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="font-semibold">{order.id}</h3>
                          <Badge className={getStatusColor(order.status)}>
                            {getStatusText(order.status)}
                          </Badge>
                        </div>
                        <p className="text-sm font-medium">{order.product} • {order.quantity}</p>
                        <p className="text-sm text-muted-foreground">{order.vendorName} • {order.vendorBusiness}</p>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="font-bold text-lg text-primary">{order.totalAmount}</p>
                      <p className="text-sm text-muted-foreground">Commande: {new Date(order.orderDate).toLocaleDateString('fr-FR')}</p>
                      <p className="text-sm text-muted-foreground">Livraison: {new Date(order.deliveryDate).toLocaleDateString('fr-FR')}</p>
                      {order.rating && (
                        <div className="flex items-center gap-1 justify-end mt-1">
                          {renderStars(order.rating)}
                        </div>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Eye className="h-4 w-4 mr-1" />
                        Détails
                      </Button>
                      {order.status === 'delivered' && !order.rating && (
                        <Button size="sm" className="bg-gradient-to-r from-yellow-500 to-yellow-600">
                          <Star className="h-4 w-4 mr-1" />
                          Noter
                        </Button>
                      )}
                      {order.status === 'pending' && (
                        <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700">
                          Annuler
                        </Button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="cursor-pointer hover:shadow-medium transition-shadow">
            <CardContent className="p-6 text-center">
              <ShoppingBag className="h-12 w-12 text-blue-500 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Nouvelle Commande</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Parcourez le marketplace pour faire une nouvelle commande
              </p>
              <Button variant="outline" size="sm">Aller au marketplace</Button>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-medium transition-shadow">
            <CardContent className="p-6 text-center">
              <Truck className="h-12 w-12 text-purple-500 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Suivi Livraisons</h3>
              <p className="text-sm text-muted-foreground mb-4">
                {inTransitOrders} commandes en cours de livraison
              </p>
              <Button variant="outline" size="sm">Suivre livraisons</Button>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-medium transition-shadow">
            <CardContent className="p-6 text-center">
              <Star className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Évaluations</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Évaluez vos achats et aidez la communauté
              </p>
              <Button variant="outline" size="sm">Voir évaluations</Button>
            </CardContent>
          </Card>
        </div>

        {/* Recent Vendors */}
        <Card>
          <CardHeader>
            <CardTitle>Vendeurs Récents</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {orders.slice(0, 4).map((order) => (
                <div key={`vendor-${order.id}`} className="p-4 bg-gray-50 rounded-lg text-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-light rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-white font-bold text-sm">
                      {order.vendorName.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <h4 className="font-semibold text-sm">{order.vendorName}</h4>
                  <p className="text-xs text-muted-foreground">{order.vendorBusiness}</p>
                  <Button size="sm" variant="outline" className="mt-2 text-xs">
                    Contacter
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default BuyerCommandes;
