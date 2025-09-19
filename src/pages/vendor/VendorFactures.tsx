import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { FileText, Download, Eye, Plus, Search, Filter } from "lucide-react";

const VendorFactures = () => {
  const invoices = [
    {
      id: "FACT-2025-001",
      customerName: "Fatou Diallo",
      customerPhone: "+221 77 123 45 67",
      amount: "22,500 FCFA",
      status: "paid",
      issueDate: "2025-03-20",
      dueDate: "2025-03-27",
      items: [
        { product: "Riz local premium", quantity: "50 kg", unitPrice: "450 FCFA/kg" }
      ]
    },
    {
      id: "FACT-2025-002",
      customerName: "Moussa Seck",
      customerPhone: "+221 76 987 65 43",
      amount: "7,500 FCFA",
      status: "pending",
      issueDate: "2025-03-19",
      dueDate: "2025-03-26",
      items: [
        { product: "Tomates fraîches", quantity: "25 kg", unitPrice: "300 FCFA/kg" }
      ]
    },
    {
      id: "FACT-2025-003",
      customerName: "Aïssatou Ba",
      customerPhone: "+221 78 456 78 90",
      amount: "12,000 FCFA",
      status: "paid",
      issueDate: "2025-03-18",
      dueDate: "2025-03-25",
      items: [
        { product: "Mil doré", quantity: "30 kg", unitPrice: "400 FCFA/kg" }
      ]
    },
    {
      id: "FACT-2025-004",
      customerName: "Omar Ndiaye",
      customerPhone: "+221 77 654 32 10",
      amount: "12,000 FCFA",
      status: "overdue",
      issueDate: "2025-03-10",
      dueDate: "2025-03-17",
      items: [
        { product: "Mangues", quantity: "15 kg", unitPrice: "800 FCFA/kg" }
      ]
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-700';
      case 'pending': return 'bg-yellow-100 text-yellow-700';
      case 'overdue': return 'bg-red-100 text-red-700';
      case 'draft': return 'bg-gray-100 text-gray-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'paid': return 'Payée';
      case 'pending': return 'En attente';
      case 'overdue': return 'En retard';
      case 'draft': return 'Brouillon';
      default: return status;
    }
  };

  const paidInvoices = invoices.filter(inv => inv.status === 'paid').length;
  const pendingInvoices = invoices.filter(inv => inv.status === 'pending').length;
  const overdueInvoices = invoices.filter(inv => inv.status === 'overdue').length;
  const totalRevenue = invoices
    .filter(inv => inv.status === 'paid')
    .reduce((sum, inv) => sum + parseInt(inv.amount.replace(/[^\d]/g, '')), 0);

  return (
    <DashboardLayout title="Factures" currentPage="factures">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Gestion des Factures</h2>
            <p className="text-muted-foreground">Créez et gérez vos factures clients</p>
          </div>
          <Button className="flex items-center gap-2 bg-gradient-to-r from-primary to-primary-light">
            <Plus className="h-4 w-4" />
            Nouvelle facture
          </Button>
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
                  <p className="text-sm text-muted-foreground">Revenus totaux</p>
                  <p className="text-2xl font-bold text-foreground">{totalRevenue.toLocaleString()} FCFA</p>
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
                      <p className="text-sm text-muted-foreground">{invoice.customerName} • {invoice.customerPhone}</p>
                      <p className="text-sm font-medium">{invoice.items[0].product}</p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="font-bold text-lg text-primary">{invoice.amount}</p>
                    <p className="text-sm text-muted-foreground">Émise: {new Date(invoice.issueDate).toLocaleDateString('fr-FR')}</p>
                    <p className="text-sm text-muted-foreground">Échéance: {new Date(invoice.dueDate).toLocaleDateString('fr-FR')}</p>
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
                        Marquer payée
                      </Button>
                    )}
                  </div>
                </div>
              ))}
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
                {overdueInvoices} factures nécessitent un suivi
              </p>
              <Button variant="outline" size="sm">Relancer clients</Button>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-medium transition-shadow">
            <CardContent className="p-6 text-center">
              <Plus className="h-12 w-12 text-blue-500 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Modèles de Facture</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Créez et gérez vos modèles
              </p>
              <Button variant="outline" size="sm">Gérer modèles</Button>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-medium transition-shadow">
            <CardContent className="p-6 text-center">
              <Download className="h-12 w-12 text-green-500 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Export Comptable</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Exportez vos données comptables
              </p>
              <Button variant="outline" size="sm">Exporter</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default VendorFactures;
