import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Warehouse, AlertTriangle, TrendingUp, Package, Search, Plus } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const VendorStock = () => {
  const { toast } = useToast();
  const [isRestockModalOpen, setIsRestockModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [restockData, setRestockData] = useState({
    quantity: '',
    supplier: '',
    cost: '',
    notes: ''
  });
  const [stockItems, setStockItems] = useState([
    {
      id: 1,
      name: "Riz local premium",
      category: "Céréales",
      currentStock: 350,
      minStock: 100,
      unit: "kg",
      lastRestocked: "2025-03-15",
      status: "good"
    },
    {
      id: 2,
      name: "Tomates fraîches",
      category: "Légumes",
      currentStock: 45,
      minStock: 50,
      unit: "kg",
      lastRestocked: "2025-03-18",
      status: "low"
    },
    {
      id: 3,
      name: "Mil doré",
      category: "Céréales",
      currentStock: 15,
      minStock: 100,
      unit: "kg",
      lastRestocked: "2025-03-10",
      status: "critical"
    },
    {
      id: 4,
      name: "Mangues",
      category: "Fruits",
      currentStock: 200,
      minStock: 80,
      unit: "kg",
      lastRestocked: "2025-03-17",
      status: "good"
    }
  ]);

  const handleRestockItem = (item: any) => {
    setSelectedItem(item);
    setRestockData({
      quantity: '',
      supplier: '',
      cost: '',
      notes: ''
    });
    setIsRestockModalOpen(true);
  };

  const handleAddStock = () => {
    setSelectedItem(null);
    setRestockData({
      quantity: '',
      supplier: '',
      cost: '',
      notes: ''
    });
    setIsRestockModalOpen(true);
  };

  const handleSaveRestock = () => {
    if (selectedItem) {
      // Restock existing item
      const quantity = parseInt(restockData.quantity);
      if (quantity > 0) {
        setStockItems(prev => prev.map(item => 
          item.id === selectedItem.id 
            ? { 
                ...item, 
                currentStock: item.currentStock + quantity,
                lastRestocked: new Date().toISOString(),
                status: item.currentStock + quantity >= item.minStock ? 'good' : item.currentStock + quantity < item.minStock * 0.5 ? 'critical' : 'low'
              }
            : item
        ));
        toast({
          title: "Stock mis à jour",
          description: `${quantity} ${selectedItem.unit} ajoutés au stock de ${selectedItem.name}`,
          duration: 3000,
        });
      }
    } else {
      // Add new stock item
      if (restockData.quantity && restockData.supplier) {
        const newItem = {
          id: Date.now(),
          name: restockData.supplier,
          category: "Nouveau",
          currentStock: parseInt(restockData.quantity),
          minStock: 50,
          unit: "kg",
          lastRestocked: new Date().toISOString(),
          status: "good"
        };
        setStockItems(prev => [...prev, newItem]);
        toast({
          title: "Nouveau produit ajouté",
          description: `${restockData.supplier} ajouté au stock avec ${restockData.quantity} kg`,
          duration: 3000,
        });
      }
    }
    setIsRestockModalOpen(false);
    setSelectedItem(null);
    setRestockData({ quantity: '', supplier: '', cost: '', notes: '' });
  };

  const handleInputChange = (field: string, value: string) => {
    setRestockData(prev => ({ ...prev, [field]: value }));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'good': return 'bg-green-100 text-green-700';
      case 'low': return 'bg-yellow-100 text-yellow-700';
      case 'critical': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'good': return 'Stock suffisant';
      case 'low': return 'Stock faible';
      case 'critical': return 'Stock critique';
      default: return status;
    }
  };

  const criticalItems = stockItems.filter(item => item.status === 'critical').length;
  const lowItems = stockItems.filter(item => item.status === 'low').length;
  const totalValue = stockItems.reduce((sum, item) => sum + (item.currentStock * 400), 0); // Estimated value

  return (
    <DashboardLayout title="Gestion du Stock" currentPage="stock">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Gestion du Stock</h2>
            <p className="text-muted-foreground">Surveillez et gérez votre inventaire</p>
          </div>
          <Button 
            className="flex items-center gap-2 bg-gradient-to-r from-primary to-primary-light"
            onClick={handleAddStock}
          >
            <Plus className="h-4 w-4" />
            Ajouter au stock
          </Button>
        </div>

        {/* Stock Overview */}
        <div className="grid md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Articles en stock</p>
                  <p className="text-2xl font-bold text-foreground">{stockItems.length}</p>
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
                  <p className="text-sm text-muted-foreground">Stock critique</p>
                  <p className="text-2xl font-bold text-red-600">{criticalItems}</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center">
                  <AlertTriangle className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Stock faible</p>
                  <p className="text-2xl font-bold text-yellow-600">{lowItems}</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Valeur totale</p>
                  <p className="text-2xl font-bold text-foreground">{totalValue.toLocaleString()} FCFA</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                  <Warehouse className="h-6 w-6 text-white" />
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
                  placeholder="Rechercher un produit..."
                  className="pl-10"
                />
              </div>
              <Button variant="outline">Filtrer</Button>
            </div>
          </CardContent>
        </Card>

        {/* Stock Table */}
        <Card>
          <CardHeader>
            <CardTitle>Inventaire des Produits</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {stockItems.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <h3 className="font-medium">{item.name}</h3>
                      <Badge className={getStatusColor(item.status)}>
                        {getStatusText(item.status)}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{item.category}</p>
                  </div>
                  
                  <div className="flex items-center gap-8">
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground">Stock actuel</p>
                      <p className="font-bold text-lg">{item.currentStock} {item.unit}</p>
                    </div>
                    
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground">Stock minimum</p>
                      <p className="font-medium">{item.minStock} {item.unit}</p>
                    </div>
                    
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground">Dernier réappro</p>
                      <p className="font-medium">{new Date(item.lastRestocked).toLocaleDateString('fr-FR')}</p>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">Modifier</Button>
                      <Button 
                        size="sm" 
                        className="bg-gradient-to-r from-primary to-primary-light"
                        onClick={() => handleRestockItem(item)}
                      >
                        Réapprovisionner
                      </Button>
                    </div>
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
              <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Alertes Stock</h3>
              <p className="text-sm text-muted-foreground mb-4">
                {criticalItems + lowItems} produits nécessitent votre attention
              </p>
              <Button variant="outline" size="sm">Voir les alertes</Button>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-medium transition-shadow">
            <CardContent className="p-6 text-center">
              <Package className="h-12 w-12 text-blue-500 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Commande Fournisseur</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Passez une commande pour réapprovisionner
              </p>
              <Button variant="outline" size="sm">Nouvelle commande</Button>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-medium transition-shadow">
            <CardContent className="p-6 text-center">
              <TrendingUp className="h-12 w-12 text-green-500 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Rapport Stock</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Générez un rapport détaillé de votre stock
              </p>
              <Button variant="outline" size="sm">Générer rapport</Button>
            </CardContent>
          </Card>
        </div>

        {/* Restock Modal */}
        <Dialog open={isRestockModalOpen} onOpenChange={setIsRestockModalOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>
                {selectedItem ? `Réapprovisionner ${selectedItem.name}` : 'Ajouter un nouveau produit au stock'}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              {selectedItem && (
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-900 mb-2">Produit sélectionné:</h4>
                  <p className="text-sm text-blue-700">{selectedItem.name}</p>
                  <p className="text-sm text-blue-600">Stock actuel: {selectedItem.currentStock} {selectedItem.unit}</p>
                  <p className="text-sm text-blue-600">Stock minimum: {selectedItem.minStock} {selectedItem.unit}</p>
                </div>
              )}

              <div className="space-y-4">
                {!selectedItem && (
                  <div className="space-y-2">
                    <Label htmlFor="supplier">Nom du produit</Label>
                    <Input
                      id="supplier"
                      value={restockData.supplier}
                      onChange={(e) => handleInputChange('supplier', e.target.value)}
                      placeholder="Ex: Riz basmati"
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="quantity">Quantité à ajouter</Label>
                  <Input
                    id="quantity"
                    type="number"
                    value={restockData.quantity}
                    onChange={(e) => handleInputChange('quantity', e.target.value)}
                    placeholder={selectedItem ? `Ex: 100 ${selectedItem?.unit || 'kg'}` : "Ex: 100"}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="cost">Coût d'achat (optionnel)</Label>
                  <Input
                    id="cost"
                    value={restockData.cost}
                    onChange={(e) => handleInputChange('cost', e.target.value)}
                    placeholder="Ex: 45,000 FCFA"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Notes (optionnel)</Label>
                  <Input
                    id="notes"
                    value={restockData.notes}
                    onChange={(e) => handleInputChange('notes', e.target.value)}
                    placeholder="Ex: Fournisseur: Ferme Bio Thiès"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <Button variant="outline" onClick={() => setIsRestockModalOpen(false)}>
                  Annuler
                </Button>
                <Button 
                  onClick={handleSaveRestock}
                  className="bg-gradient-to-r from-green-500 to-green-600"
                  disabled={!restockData.quantity || (!selectedItem && !restockData.supplier)}
                >
                  {selectedItem ? 'Réapprovisionner' : 'Ajouter au stock'}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
};

export default VendorStock;
