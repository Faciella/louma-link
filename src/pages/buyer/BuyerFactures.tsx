import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { FileText, Download, Eye, Search, Filter } from "lucide-react";

const BuyerFactures = () => {
  const invoices = [
    {
      id: "FACT-2025-001",
      vendorName: "Amadou Diallo",
      vendorBusiness: "Ferme Bio Thiès",
      vendorPhone: "+221 77 123 45 67",
      amount: "22,500 FCFA",
      status: "paid",
      issueDate: "2025-03-18",
      dueDate: "2025-03-25",
      paymentDate: "2025-03-20",
      items: [
        { product: "Riz local premium", quantity: "50 kg", unitPrice: "450 FCFA/kg", total: "22,500 FCFA" }
      ]
    },
    {
      id: "FACT-2025-002",
      vendorName: "Fatou Seck",
      vendorBusiness: "Jardins de Niayes",
      vendorPhone: "+221 76 987 65 43",
      amount: "7,500 FCFA",
      status: "pending",
      issueDate: "2025-03-19",
      dueDate: "2025-03-26",
      paymentDate: null,
      items: [
        { product: "Tomates fraîches", quantity: "25 kg", unitPrice: "300 FCFA/kg", total: "7,500 FCFA" }
      ]
    },
    {
      id: "FACT-2025-003",
      vendorName: "Moussa Ba",
      vendorBusiness: "Élevage Casamance",
      vendorPhone: "+221 78 456 78 90",
      amount: "12,000 FCFA",
      status: "paid",
      issueDate: "2025-03-20",
      dueDate: "2025-03-27",
      paymentDate: "2025-03-22",
      items: [
        { product: "Mil doré", quantity: "30 kg", unitPrice: "400 FCFA/kg", total: "12,000 FCFA" }
      ]
    },
    {
      id: "FACT-2025-004",
      vendorName: "Aïssatou Diop",
      vendorBusiness: "Fruits de Podor",
      vendorPhone: "+221 77 654 32 10",
      amount: "12,000 FCFA",
      status: "overdue",
      issueDate: "2025-03-10",
      dueDate: "2025-03-17",
      paymentDate: null,
      items: [
        { product: "Mangues", quantity: "15 kg", unitPrice: "800 FCFA/kg", total: "12,000 FCFA" }
      ]
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-700';
      case 'pending': return 'bg-yellow-100 text-yellow-700';
      case 'overdue': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'paid': return 'Payée';
      case 'pending': return 'En attente';
      case 'overdue': return 'En retard';
      default: return status;
    }
  };

  const paidInvoices = invoices.filter(inv => inv.status === 'paid').length;
  const pendingInvoices = invoices.filter(inv => inv.status === 'pending').length;
  const overdueInvoices = invoices.filter(inv => inv.status === 'overdue').length;
  const totalPaid = invoices
    .filter(inv => inv.status === 'paid')
    .reduce((sum, inv) => sum + parseInt(inv.amount.replace(/[^\d]/g, '')), 0);

  return (
    <DashboardLayout title="Mes Factures" currentPage="factures">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-2xl font-bold text-foreground">Mes Factures</h2>
          <p className="text-muted-foreground">Consultez et gérez vos factures d'achat</p>
        </div>

        {/* Invoices Overview */}
        <div className="grid md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Factures payées</p>
                  <p className="text-2xl font-bold text-green-600">{paidInvoices}</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                  <FileText className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">En attente</p>
                  <p className="text-2xl font-bold text-yellow-600">{pendingInvoices}</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl flex items-center justify-center">
                  <FileText className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">En retard</p>
                  <p className="text-2xl font-bold text-red-600">{overdueInvoices}</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center">
                  <FileText className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total payé</p>
                  <p className="text-2xl font-bold text-foreground">{totalPaid.toLocaleString()} FCFA</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <FileText className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card>
          <CardContent className="p-6">
            <div className="flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Rechercher une facture..."
                  className="pl-10"
                />
              </div>
              <Button variant="outline" className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                Filtrer
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Invoices List */}
        <Card>
          <CardHeader>
            <CardTitle>Liste des Factures</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {invoices.map((invoice) => (
                <div key={invoice.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-light rounded-xl flex items-center justify-center">
                      <FileText className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="font-semibold">{invoice.id}</h3>
                        <Badge className={getStatusColor(invoice.status)}>
                          {getStatusText(invoice.status)}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{invoice.vendorName} • {invoice.vendorBusiness}</p>
                      <p className="text-sm font-medium">{invoice.items[0].product}</p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="font-bold text-lg text-primary">{invoice.amount}</p>
                    <p className="text-sm text-muted-foreground">Émise: {new Date(invoice.issueDate).toLocaleDateString('fr-FR')}</p>
                    <p className="text-sm text-muted-foreground">Échéance: {new Date(invoice.dueDate).toLocaleDateString('fr-FR')}</p>
                    {invoice.paymentDate && (
                      <p className="text-sm text-green-600">Payée: {new Date(invoice.paymentDate).toLocaleDateString('fr-FR')}</p>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      <Eye className="h-4 w-4 mr-1" />
                      Voir
                    </Button>
                    <Button size="sm" variant="outline">
                      <Download className="h-4 w-4 mr-1" />
                      PDF
                    </Button>
                    {invoice.status === 'pending' && (
                      <Button size="sm" className="bg-gradient-to-r from-green-500 to-green-600">
                        Payer
                      </Button>
                    )}
                    {invoice.status === 'overdue' && (
                      <Button size="sm" className="bg-gradient-to-r from-red-500 to-red-600">
                        Payer urgent
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Monthly Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Résumé Mensuel</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                <div>
                  <p className="font-medium">Mars 2025</p>
                  <p className="text-sm text-muted-foreground">{invoices.length} factures</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-600">{invoices.reduce((sum, inv) => sum + parseInt(inv.amount.replace(/[^\d]/g, '')), 0).toLocaleString()} FCFA</p>
                  <p className="text-sm text-muted-foreground">Total du mois</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="cursor-pointer hover:shadow-medium transition-shadow">
            <CardContent className="p-6 text-center">
              <FileText className="h-12 w-12 text-red-500 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Factures en Retard</h3>
              <p className="text-sm text-muted-foreground mb-4">
                {overdueInvoices} factures nécessitent un paiement urgent
              </p>
              <Button variant="outline" size="sm">Payer maintenant</Button>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-medium transition-shadow">
            <CardContent className="p-6 text-center">
              <Download className="h-12 w-12 text-blue-500 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Téléchargements</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Téléchargez vos factures en PDF
              </p>
              <Button variant="outline" size="sm">Tout télécharger</Button>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-medium transition-shadow">
            <CardContent className="p-6 text-center">
              <FileText className="h-12 w-12 text-green-500 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Historique</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Consultez l'historique de vos paiements
              </p>
              <Button variant="outline" size="sm">Voir historique</Button>
            </CardContent>
          </Card>
        </div>

        {/* Payment Methods */}
        <Card>
          <CardHeader>
            <CardTitle>Moyens de Paiement</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 border rounded-lg text-center">
                <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <span className="text-white font-bold">OM</span>
                </div>
                <h3 className="font-semibold">Orange Money</h3>
                <p className="text-sm text-muted-foreground">Paiement mobile</p>
              </div>
              
              <div className="p-4 border rounded-lg text-center">
                <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <span className="text-white font-bold">WM</span>
                </div>
                <h3 className="font-semibold">Wave Money</h3>
                <p className="text-sm text-muted-foreground">Paiement mobile</p>
              </div>
              
              <div className="p-4 border rounded-lg text-center">
                <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <span className="text-white font-bold">CB</span>
                </div>
                <h3 className="font-semibold">Carte Bancaire</h3>
                <p className="text-sm text-muted-foreground">Paiement sécurisé</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default BuyerFactures;
