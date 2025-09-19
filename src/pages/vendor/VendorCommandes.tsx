import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Clock, CheckCircle, XCircle, Eye } from "lucide-react";

const VendorCommandes = () => {
  const orders = [
    {
      id: "CMD-001",
      customerName: "Fatou Diallo",
      customerPhone: "+221 77 123 45 67",
      product: "Riz local premium",
      quantity: "50 kg",
      totalAmount: "22,500 FCFA",
      status: "pending",
      orderDate: "2025-03-20",
      deliveryDate: "2025-03-22"
    },
    {
      id: "CMD-002",
      customerName: "Moussa Seck",
      customerPhone: "+221 76 987 65 43",
      product: "Tomates fraîches",
      quantity: "25 kg",
      totalAmount: "7,500 FCFA",
      status: "confirmed",
      orderDate: "2025-03-19",
      deliveryDate: "2025-03-21"
    },
    {
      id: "CMD-003",
      customerName: "Aïssatou Ba",
      customerPhone: "+221 78 456 78 90",
      product: "Mil doré",
      quantity: "30 kg",
      totalAmount: "12,000 FCFA",
      status: "delivered",
      orderDate: "2025-03-18",
      deliveryDate: "2025-03-20"
    },
    {
      id: "CMD-004",
      customerName: "Omar Ndiaye",
      customerPhone: "+221 77 654 32 10",
      product: "Mangues",
      quantity: "15 kg",
      totalAmount: "12,000 FCFA",
      status: "cancelled",
      orderDate: "2025-03-17",
      deliveryDate: "2025-03-19"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-700';
      case 'confirmed': return 'bg-blue-100 text-blue-700';
      case 'delivered': return 'bg-green-100 text-green-700';
      case 'cancelled': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending': return 'En attente';
      case 'confirmed': return 'Confirmée';
      case 'delivered': return 'Livrée';
      case 'cancelled': return 'Annulée';
      default: return status;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return Clock;
      case 'confirmed': return CheckCircle;
      case 'delivered': return CheckCircle;
      case 'cancelled': return XCircle;
      default: return Clock;
    }
  };

  const pendingOrders = orders.filter(order => order.status === 'pending').length;
  const confirmedOrders = orders.filter(order => order.status === 'confirmed').length;
  const deliveredOrders = orders.filter(order => order.status === 'delivered').length;
  const totalRevenue = orders
    .filter(order => order.status === 'delivered')
    .reduce((sum, order) => sum + parseInt(order.totalAmount.replace(/[^\d]/g, '')), 0);

  return (
    <DashboardLayout title="Commandes" currentPage="commandes">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-2xl font-bold text-foreground">Gestion des Commandes</h2>
          <p className="text-muted-foreground">Suivez et gérez vos commandes clients</p>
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
                  <ShoppingCart className="h-6 w-6 text-white" />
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
                  <CheckCircle className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Revenus</p>
                  <p className="text-2xl font-bold text-foreground">{totalRevenue.toLocaleString()} FCFA</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Orders List */}
        <Card>
          <CardHeader>
            <CardTitle>Liste des Commandes</CardTitle>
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
                        <p className="text-sm text-muted-foreground">{order.customerName} • {order.customerPhone}</p>
                        <p className="text-sm font-medium">{order.product} • {order.quantity}</p>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="font-bold text-lg text-primary">{order.totalAmount}</p>
                      <p className="text-sm text-muted-foreground">Commande: {new Date(order.orderDate).toLocaleDateString('fr-FR')}</p>
                      <p className="text-sm text-muted-foreground">Livraison: {new Date(order.deliveryDate).toLocaleDateString('fr-FR')}</p>
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Eye className="h-4 w-4 mr-1" />
                        Voir
                      </Button>
                      {order.status === 'pending' && (
                        <Button size="sm" className="bg-gradient-to-r from-green-500 to-green-600">
                          Confirmer
                        </Button>
                      )}
                      {order.status === 'confirmed' && (
                        <Button size="sm" className="bg-gradient-to-r from-blue-500 to-blue-600">
                          Livrer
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
              <Clock className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Commandes Urgentes</h3>
              <p className="text-sm text-muted-foreground mb-4">
                {pendingOrders} commandes en attente de confirmation
              </p>
              <Button variant="outline" size="sm">Traiter maintenant</Button>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-medium transition-shadow">
            <CardContent className="p-6 text-center">
              <ShoppingCart className="h-12 w-12 text-blue-500 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Livraisons du Jour</h3>
              <p className="text-sm text-muted-foreground mb-4">
                {confirmedOrders} commandes à livrer aujourd'hui
              </p>
              <Button variant="outline" size="sm">Planifier livraisons</Button>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-medium transition-shadow">
            <CardContent className="p-6 text-center">
              <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Rapport Mensuel</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Générez un rapport de vos commandes
              </p>
              <Button variant="outline" size="sm">Télécharger</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default VendorCommandes;
