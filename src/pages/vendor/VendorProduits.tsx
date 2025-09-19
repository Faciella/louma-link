import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useProducts } from "@/contexts/ProductsContext";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { Package, Plus, Edit, Trash2, Eye } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const VendorProduits = () => {
  const { products, getProductsBySeller, updateProduct, deleteProduct } = useProducts();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editFormData, setEditFormData] = useState<any>({});

  const myProducts = user ? getProductsBySeller(user.id) : [];

  const handleViewProduct = (product: any) => {
    setSelectedProduct(product);
    setIsViewDialogOpen(true);
  };

  const handleEditProduct = (product: any) => {
    setSelectedProduct(product);
    setEditFormData({
      name: product.name,
      category: product.category,
      quantity: product.quantity,
      location: product.location,
      price: product.price,
      description: product.description
    });
    setIsEditDialogOpen(true);
  };

  const handleSaveEdit = () => {
    if (selectedProduct) {
      // Check if it's a static product (starts with 'static-') or a real product
      if (selectedProduct.id.toString().startsWith('static-')) {
        // For static products, show demo message with toast
        console.log('Static product updated (demo only):', editFormData);
        toast({
          title: "Modification simulée",
          description: `Le produit "${editFormData.name}" a été modifié (démo seulement).`,
          duration: 3000,
        });
      } else {
        // For real products, update in the context
        updateProduct(selectedProduct.id, {
          name: editFormData.name,
          category: editFormData.category,
          quantity: editFormData.quantity,
          location: editFormData.location,
          price: editFormData.price,
          description: editFormData.description
        });
        console.log('Real product updated successfully:', editFormData);
        toast({
          title: "Produit modifié",
          description: `Le produit "${editFormData.name}" a été modifié avec succès.`,
          duration: 3000,
        });
      }
      setIsEditDialogOpen(false);
      setSelectedProduct(null);
      setEditFormData({});
    }
  };

  const handleDeleteProduct = (productId: string) => {
    // Check if it's a static product or a real product
    if (productId.toString().startsWith('static-')) {
      // For static products, show a demo message
      console.log('Static product deletion (demo only):', productId);
      toast({
        title: "Suppression simulée",
        description: "Les produits statiques ne peuvent pas être supprimés dans cette démo.",
        duration: 3000,
      });
    } else {
      // For real products, delete from the context
      deleteProduct(productId);
      console.log('Real product deleted:', productId);
      toast({
        title: "Produit supprimé",
        description: "Le produit a été supprimé avec succès.",
        duration: 3000,
      });
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setEditFormData(prev => ({ ...prev, [field]: value }));
  };

  // Products from Acheter page (static products that vendors can manage)
  const staticProducts = [
    {
      id: 'static-1',
      name: 'Riz local de qualité',
      category: 'Céréales',
      quantity: '500 kg',
      location: 'Thiès',
      price: '450 FCFA/kg',
      description: 'Riz cultivé sans pesticides, récolte récente',
      images: ['https://img.passeportsante.net/1200x675/2021-05-03/i102158-riz-nu.jpg'],
      status: 'active',
      createdAt: new Date().toISOString()
    },
    {
      id: 'static-2',
      name: 'Tomates fraîches',
      category: 'Légumes',
      quantity: '200 kg',
      location: 'Niayes',
      price: '300 FCFA/kg',
      description: 'Tomates de saison, parfaites pour la transformation',
      images: ['https://bmt-africa.com/wp-content/uploads/2024/11/img-bmt-tomate-fraiche.jpg'],
      status: 'active',
      createdAt: new Date().toISOString()
    },
    {
      id: 'static-3',
      name: 'Mil de qualité',
      category: 'Céréales',
      quantity: '300 kg',
      location: 'Casamance',
      price: '400 FCFA/kg',
      description: 'Mil de haute qualité, idéal pour la transformation',
      images: ['https://www.rural21.com/fileadmin/img/content/News/News_2022/News_8_22_klein.jpg'],
      status: 'active',
      createdAt: new Date().toISOString()
    },
    {
      id: 'static-4',
      name: 'Légumes variés',
      category: 'Légumes',
      quantity: '150 kg',
      location: 'Podor',
      price: '250 FCFA/kg',
      description: 'Mélange de légumes frais de saison',
      images: ['https://lequotidien.sn/wp-content/uploads/2021/05/legumes.jpg'],
      status: 'active',
      createdAt: new Date().toISOString()
    },
    {
      id: 'static-5',
      name: 'Maïs grain sec',
      category: 'Céréales',
      quantity: '400 kg',
      location: 'Kaffrine',
      price: '350 FCFA/kg',
      description: 'Maïs de qualité supérieure, bien conservé',
      images: ['https://fndasp.sn/wp-content/uploads/2024/05/vignette-focusmais.png'],
      status: 'active',
      createdAt: new Date().toISOString()
    },
    {
      id: 'static-6',
      name: 'Carottes fraîches',
      category: 'Légumes',
      quantity: '250 kg',
      location: 'Louga',
      price: '280 FCFA/kg',
      description: 'Carottes et oignons frais, directement du champ',
      images: ['https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh-zA8jh9GNWoKL0mItsNMdeNDEszZltpRKGARF3tbYkl7DnT6nK35M1LnoO_EeZp3TCCIKJWhu2DUGXP6KlNigZ4RbxAS9VFduanJJdgDFy3kvFhjR3FEmddbGgzbS3eJawXT1QnfWoo8/s1920/vegetables-1067269_1920.jpg'],
      status: 'active',
      createdAt: new Date().toISOString()
    },
    {
      id: 'static-7',
      name: 'Bœufs de race locale',
      category: 'Bétail',
      quantity: '5 têtes',
      location: 'Tambacounda',
      price: '250,000 FCFA/tête',
      description: 'Bœufs en bonne santé, âgés de 2-3 ans, parfaits pour l\'élevage',
      images: ['https://laboucheriedelaferme.fr/234-large_default/steak-de-boeuf-bio.jpg'],
      status: 'active',
      createdAt: new Date().toISOString()
    },
    {
      id: 'static-8',
      name: 'Chèvres et moutons',
      category: 'Bétail',
      quantity: '12 têtes',
      location: 'Kolda',
      price: '45,000 FCFA/tête',
      description: 'Petit bétail de qualité, idéal pour les fêtes et cérémonies',
      images: ['https://storage.sbg.cloud.ovh.net/v1/AUTH_dd430e2a89404e97bf6a772afa5dd938/2als-production-public/producer_photo/1464922269.8535.jpg'],
      status: 'active',
      createdAt: new Date().toISOString()
    },
    {
      id: 'static-9',
      name: 'Mangues de Keur Moussa',
      category: 'Fruits',
      quantity: '300 kg',
      location: 'Thiès',
      price: '800 FCFA/kg',
      description: 'Mangues sucrées et juteuses, récolte de la semaine',
      images: ['https://res-5.cloudinary.com/hv9ssmzrz/image/fetch/s--dyKZkEL0--/c_fill,f_auto,h_600,q_auto,w_800/https://images-ca-1-0-1-eu.s3-eu-west-1.amazonaws.com/photos/original/784/mangue-produit-AdobeStock_305939384.jpg?_a=BACCg+GT'],
      status: 'active',
      createdAt: new Date().toISOString()
    },
    {
      id: 'static-10',
      name: 'Bananes plantains',
      category: 'Fruits',
      quantity: '200 kg',
      location: 'Ziguinchor',
      price: '600 FCFA/kg',
      description: 'Bananes plantains mûres, parfaites pour la cuisine',
      images: ['https://woody.cloudly.space/app/uploads/martinique-tour/2024/11/thumbs/marche-bananeplantain-fruit-martinique-1920x960.webp'],
      status: 'active',
      createdAt: new Date().toISOString()
    },
    {
      id: 'static-11',
      name: 'Oranges de Casamance',
      category: 'Fruits',
      quantity: '150 kg',
      location: 'Kolda',
      price: '700 FCFA/kg',
      description: 'Oranges juteuses et vitaminées, récolte fraîche',
      images: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTruadskEo8oLM6kAYY5av1k9Y_WdZ1xjRqOnI3x_01GHNOvRlE5lpxBDRIsxuJ7gkAgLg&usqp=CAU'],
      status: 'active',
      createdAt: new Date().toISOString()
    },
    {
      id: 'static-12',
      name: 'Vaches laitières',
      category: 'Bétail',
      quantity: '3 têtes',
      location: 'Diourbel',
      price: '180,000 FCFA/tête',
      description: 'Vaches laitières productives, avec certificats de santé',
      images: ['https://actu.rts.sn/wp-content/uploads/2025/02/WhatsApp-Image-2025-02-25-at-17.12.14-1024x681.jpeg'],
      status: 'active',
      createdAt: new Date().toISOString()
    }
  ];

  // Combine user's products with static products from Acheter page
  const displayProducts = [...myProducts, ...staticProducts];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-700';
      case 'sold': return 'bg-blue-100 text-blue-700';
      case 'expired': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return 'Actif';
      case 'sold': return 'Vendu';
      case 'expired': return 'Expiré';
      default: return status;
    }
  };

  return (
    <DashboardLayout title="Mes Produits" currentPage="produits">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Mes Produits</h2>
            <p className="text-muted-foreground">Gérez vos annonces et produits</p>
          </div>
          <Button
            onClick={() => navigate('/vendre')}
            className="flex items-center gap-2 bg-gradient-to-r from-primary to-primary-light"
          >
            <Plus className="h-4 w-4" />
            Ajouter un produit
          </Button>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayProducts.map((product) => (
            <Card key={product.id} className="hover:shadow-medium transition-shadow">
              {product.images && product.images.length > 0 && (
                <div className="aspect-video overflow-hidden rounded-t-lg">
                  <img 
                    src={product.images[0]} 
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-lg">{product.name}</h3>
                  <Badge className={getStatusColor(product.status)}>
                    {getStatusText(product.status)}
                  </Badge>
                </div>
                
                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                  {product.description}
                </p>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Catégorie:</span>
                    <span className="font-medium">{product.category}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Quantité:</span>
                    <span className="font-medium">{product.quantity}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Prix:</span>
                    <span className="font-medium text-primary">{product.price || 'Négociable'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Lieu:</span>
                    <span className="font-medium">{product.location}</span>
                  </div>
                </div>

                <div className="flex gap-2 mt-4">
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="flex-1"
                    onClick={() => handleViewProduct(product)}
                  >
                    <Eye className="h-4 w-4 mr-1" />
                    Voir
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="flex-1"
                    onClick={() => handleEditProduct(product)}
                  >
                    <Edit className="h-4 w-4 mr-1" />
                    Modifier
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Supprimer le produit</AlertDialogTitle>
                        <AlertDialogDescription>
                          Êtes-vous sûr de vouloir supprimer "{product.name}" ? Cette action est irréversible.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Annuler</AlertDialogCancel>
                        <AlertDialogAction 
                          onClick={() => handleDeleteProduct(product.id)}
                          className="bg-red-600 hover:bg-red-700"
                        >
                          Supprimer
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-green-600">{displayProducts.filter(p => p.status === 'active').length}</div>
              <div className="text-sm text-muted-foreground">Produits actifs</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-blue-600">{displayProducts.filter(p => p.status === 'sold').length}</div>
              <div className="text-sm text-muted-foreground">Produits vendus</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-orange-600">{displayProducts.length}</div>
              <div className="text-sm text-muted-foreground">Total produits</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-purple-600">24</div>
              <div className="text-sm text-muted-foreground">Vues ce mois</div>
            </CardContent>
          </Card>
        </div>

        {/* View Product Dialog */}
        <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Détails du Produit</DialogTitle>
            </DialogHeader>
            {selectedProduct && (
              <div className="space-y-6">
                {selectedProduct.images && selectedProduct.images.length > 0 && (
                  <div className="aspect-video overflow-hidden rounded-lg">
                    <img 
                      src={selectedProduct.images[0]} 
                      alt={selectedProduct.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">Nom du produit</Label>
                      <p className="text-lg font-semibold">{selectedProduct.name}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">Catégorie</Label>
                      <p className="text-base">{selectedProduct.category}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">Quantité</Label>
                      <p className="text-base">{selectedProduct.quantity}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">Prix</Label>
                      <p className="text-base font-medium text-primary">{selectedProduct.price || 'Négociable'}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">Localisation</Label>
                      <p className="text-base">{selectedProduct.location}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">Statut</Label>
                      <Badge className={getStatusColor(selectedProduct.status)}>
                        {getStatusText(selectedProduct.status)}
                      </Badge>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">Date de création</Label>
                      <p className="text-base">{new Date(selectedProduct.createdAt).toLocaleDateString('fr-FR')}</p>
                    </div>
                  </div>
                </div>
                
                <div>
                  <Label className="text-sm font-medium text-muted-foreground">Description</Label>
                  <p className="text-base mt-1">{selectedProduct.description}</p>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Edit Product Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Modifier le Produit</DialogTitle>
            </DialogHeader>
            {selectedProduct && (
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="edit-name">Nom du produit</Label>
                      <Input
                        id="edit-name"
                        value={editFormData.name || ''}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="edit-category">Catégorie</Label>
                      <Select value={editFormData.category || ''} onValueChange={(value) => handleInputChange('category', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Choisir une catégorie" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Céréales">Céréales</SelectItem>
                          <SelectItem value="Légumes">Légumes</SelectItem>
                          <SelectItem value="Fruits">Fruits</SelectItem>
                          <SelectItem value="Bétail">Bétail</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="edit-quantity">Quantité</Label>
                      <Input
                        id="edit-quantity"
                        value={editFormData.quantity || ''}
                        onChange={(e) => handleInputChange('quantity', e.target.value)}
                        placeholder="Ex: 500 kg"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="edit-location">Localisation</Label>
                      <Input
                        id="edit-location"
                        value={editFormData.location || ''}
                        onChange={(e) => handleInputChange('location', e.target.value)}
                        placeholder="Ex: Thiès"
                      />
                    </div>
                    <div>
                      <Label htmlFor="edit-price">Prix</Label>
                      <Input
                        id="edit-price"
                        value={editFormData.price || ''}
                        onChange={(e) => handleInputChange('price', e.target.value)}
                        placeholder="Ex: 450 FCFA/kg"
                      />
                    </div>
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="edit-description">Description</Label>
                  <Textarea
                    id="edit-description"
                    value={editFormData.description || ''}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    rows={4}
                    placeholder="Décrivez votre produit..."
                  />
                </div>

                <div className="flex justify-end gap-3">
                  <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                    Annuler
                  </Button>
                  <Button onClick={handleSaveEdit} className="bg-gradient-to-r from-primary to-primary-light">
                    Sauvegarder
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
};

export default VendorProduits;
