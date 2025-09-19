import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useProducts } from "@/contexts/ProductsContext";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { 
  Store, 
  MapPin, 
  Star, 
  Phone, 
  Search, 
  Filter, 
  Users, 
  Eye, 
  Calendar,
  Wheat,
  Apple,
  Carrot,
  Beef,
  MessageCircle
} from "lucide-react";

const BuyerMarketplace = () => {
  const { products } = useProducts();
  const { toast } = useToast();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [hasPaid, setHasPaid] = useState<{[key: string]: boolean}>({});

  const handleContactVendor = (product: any) => {
    // Check if user has paid for this vendor's contact
    if (hasPaid[product.sellerId || product.id]) {
      // Show contact information directly
      setSelectedProduct(product);
      setIsContactModalOpen(true);
    } else {
      // Show payment modal first
      setSelectedProduct(product);
      setIsPaymentModalOpen(true);
    }
  };

  const handlePayment = (paymentMethod: string) => {
    // Simulate payment process
    setTimeout(() => {
      setHasPaid(prev => ({ ...prev, [selectedProduct.sellerId || selectedProduct.id]: true }));
      setIsPaymentModalOpen(false);
      setIsContactModalOpen(true);
      toast({
        title: "Paiement réussi!",
        description: `Paiement de 500 FCFA effectué via ${paymentMethod}. Accès aux coordonnées du vendeur débloqué.`,
        duration: 4000,
      });
    }, 1500);
  };

  const categories = [
    { name: "Céréales", icon: Wheat, color: "bg-yellow-500" },
    { name: "Fruits", icon: Apple, color: "bg-green-500" },
    { name: "Légumes", icon: Carrot, color: "bg-orange-500" },
    { name: "Bétail", icon: Beef, color: "bg-red-500" },
  ];

  // Static products from Acheter page + dynamic products from vendors
  const staticProducts = [
    {
      id: 'static-1',
      name: 'Riz local de qualité',
      category: 'Céréales',
      quantity: '500 kg',
      location: 'Thiès',
      price: '450 FCFA/kg',
      description: 'Riz cultivé sans pesticides, récolte récente',
      image: 'https://img.passeportsante.net/1200x675/2021-05-03/i102158-riz-nu.jpg',
      seller: 'Amadou Diallo',
      phone: '+221 77 123 45 67',
      date: 'Il y a 2 jours',
      sellerId: 'seller-1'
    },
    {
      id: 'static-2',
      name: 'Tomates fraîches',
      category: 'Légumes',
      quantity: '200 kg',
      location: 'Niayes',
      price: '300 FCFA/kg',
      description: 'Tomates de saison, parfaites pour la transformation',
      image: 'https://bmt-africa.com/wp-content/uploads/2024/11/img-bmt-tomate-fraiche.jpg',
      seller: 'Fatou Seck',
      phone: '+221 76 987 65 43',
      date: 'Il y a 1 jour',
      sellerId: 'seller-2'
    },
    {
      id: 'static-3',
      name: 'Mil de qualité',
      category: 'Céréales',
      quantity: '300 kg',
      location: 'Casamance',
      price: '400 FCFA/kg',
      description: 'Mil de haute qualité, idéal pour la transformation',
      image: 'https://www.rural21.com/fileadmin/img/content/News/News_2022/News_8_22_klein.jpg',
      seller: 'Moussa Ba',
      phone: '+221 78 456 78 90',
      date: 'Il y a 3 heures',
      sellerId: 'seller-3'
    },
    {
      id: 'static-4',
      name: 'Légumes variés',
      category: 'Légumes',
      quantity: '150 kg',
      location: 'Podor',
      price: '250 FCFA/kg',
      description: 'Mélange de légumes frais de saison',
      image: 'https://lequotidien.sn/wp-content/uploads/2021/05/legumes.jpg',
      seller: 'Aïssatou Diop',
      phone: '+221 77 654 32 10',
      date: 'Il y a 5 heures',
      sellerId: 'seller-4'
    },
    {
      id: 'static-5',
      name: 'Maïs grain sec',
      category: 'Céréales',
      quantity: '400 kg',
      location: 'Kaffrine',
      price: '350 FCFA/kg',
      description: 'Maïs de qualité supérieure, bien conservé',
      image: 'https://fndasp.sn/wp-content/uploads/2024/05/vignette-focusmais.png',
      seller: 'Omar Ndiaye',
      phone: '+221 76 321 98 76',
      date: 'Il y a 1 jour',
      sellerId: 'seller-5'
    },
    {
      id: 'static-6',
      name: 'Carottes fraîches',
      category: 'Légumes',
      quantity: '250 kg',
      location: 'Louga',
      price: '280 FCFA/kg',
      description: 'Carottes et oignons frais, directement du champ',
      image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh-zA8jh9GNWoKL0mItsNMdeNDEszZltpRKGARF3tbYkl7DnT6nK35M1LnoO_EeZp3TCCIKJWhu2DUGXP6KlNigZ4RbxAS9VFduanJJdgDFy3kvFhjR3FEmddbGgzbS3eJawXT1QnfWoo8/s1920/vegetables-1067269_1920.jpg',
      seller: 'Binta Fall',
      phone: '+221 78 987 12 34',
      date: 'Il y a 4 heures',
      sellerId: 'seller-6'
    },
    {
      id: 'static-7',
      name: 'Bœufs de race locale',
      category: 'Bétail',
      quantity: '5 têtes',
      location: 'Tambacounda',
      price: '250,000 FCFA/tête',
      description: 'Bœufs en bonne santé, âgés de 2-3 ans, parfaits pour l\'élevage',
      image: 'https://laboucheriedelaferme.fr/234-large_default/steak-de-boeuf-bio.jpg',
      seller: 'Ibrahima Sow',
      phone: '+221 77 555 44 33',
      date: 'Il y a 2 heures',
      sellerId: 'seller-7'
    },
    {
      id: 'static-8',
      name: 'Chèvres et moutons',
      category: 'Bétail',
      quantity: '12 têtes',
      location: 'Kolda',
      price: '45,000 FCFA/tête',
      description: 'Petit bétail de qualité, idéal pour les fêtes et cérémonies',
      image: 'https://storage.sbg.cloud.ovh.net/v1/AUTH_dd430e2a89404e97bf6a772afa5dd938/2als-production-public/producer_photo/1464922269.8535.jpg',
      seller: 'Mariama Diallo',
      phone: '+221 76 444 55 66',
      date: 'Il y a 6 heures',
      sellerId: 'seller-8'
    },
    {
      id: 'static-9',
      name: 'Mangues de Keur Moussa',
      category: 'Fruits',
      quantity: '300 kg',
      location: 'Thiès',
      price: '800 FCFA/kg',
      description: 'Mangues sucrées et juteuses, récolte de la semaine',
      image: 'https://res-5.cloudinary.com/hv9ssmzrz/image/fetch/s--dyKZkEL0--/c_fill,f_auto,h_600,q_auto,w_800/https://images-ca-1-0-1-eu.s3-eu-west-1.amazonaws.com/photos/original/784/mangue-produit-AdobeStock_305939384.jpg?_a=BACCg+GT',
      seller: 'Papa Samba',
      phone: '+221 77 888 99 00',
      date: 'Il y a 1 heure',
      sellerId: 'seller-9'
    },
    {
      id: 'static-10',
      name: 'Bananes plantains',
      category: 'Fruits',
      quantity: '200 kg',
      location: 'Ziguinchor',
      price: '600 FCFA/kg',
      description: 'Bananes plantains mûres, parfaites pour la cuisine',
      image: 'https://woody.cloudly.space/app/uploads/martinique-tour/2024/11/thumbs/marche-bananeplantain-fruit-martinique-1920x960.webp',
      seller: 'Aminata Camara',
      phone: '+221 78 777 66 55',
      date: 'Il y a 3 heures',
      sellerId: 'seller-10'
    },
    {
      id: 'static-11',
      name: 'Oranges de Casamance',
      category: 'Fruits',
      quantity: '150 kg',
      location: 'Kolda',
      price: '700 FCFA/kg',
      description: 'Oranges juteuses et vitaminées, récolte fraîche',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTruadskEo8oLM6kAYY5av1k9Y_WdZ1xjRqOnI3x_01GHNOvRlE5lpxBDRIsxuJ7gkAgLg&usqp=CAU',
      seller: 'Ousmane Faye',
      phone: '+221 76 333 22 11',
      date: 'Il y a 5 heures',
      sellerId: 'seller-11'
    },
    {
      id: 'static-12',
      name: 'Vaches laitières',
      category: 'Bétail',
      quantity: '3 têtes',
      location: 'Diourbel',
      price: '180,000 FCFA/tête',
      description: 'Vaches laitières productives, avec certificats de santé',
      image: 'https://actu.rts.sn/wp-content/uploads/2025/02/WhatsApp-Image-2025-02-25-at-17.12.14-1024x681.jpeg',
      seller: 'Modou Diagne',
      phone: '+221 77 111 22 33',
      date: 'Il y a 4 heures',
      sellerId: 'seller-12'
    }
  ];

  // Only use static products with proper images - no dynamic products from context
  // Dynamic products from vendors will be filtered out to avoid duplicates and missing images
  const dynamicProducts = products
    .filter(product => product.images && product.images.length > 0) // Only products with images
    .map(product => ({
      id: product.id,
      name: product.name,
      category: product.category,
      quantity: product.quantity,
      location: product.location,
      price: product.price || 'Négociable',
      date: `Il y a ${Math.floor((new Date().getTime() - new Date(product.createdAt).getTime()) / (1000 * 60 * 60 * 24))} jours`,
      image: product.images[0],
      seller: product.sellerName,
      description: product.description,
      phone: product.phone || '+221 XX XXX XX XX',
      sellerId: product.sellerId
    }));

  // For now, only show static products to avoid duplicates and missing images
  const allProducts = staticProducts;

  const filteredProducts = allProducts.filter(product => {
    const matchesCategory = !selectedCategory || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <DashboardLayout title="Marketplace" currentPage="marketplace">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-2xl font-bold text-foreground">Marketplace - Produits Disponibles</h2>
          <p className="text-muted-foreground">Parcourez tous les produits et contactez les vendeurs</p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher un produit ou une localisation..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline" className="flex items-center gap-2">
              <Filter className="h-4 w-4" />
              Filtres
            </Button>
          </div>

          {/* Categories */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((category) => {
              const Icon = category.icon;
              const isSelected = selectedCategory === category.name;
              return (
                <Card
                  key={category.name}
                  className={`cursor-pointer transition-all duration-200 hover:shadow-medium backdrop-blur-sm ${
                    isSelected ? 'ring-2 ring-blue-500 bg-blue-50 shadow-medium' : 'hover:bg-white/80 bg-white/60'
                  }`}
                  onClick={() => setSelectedCategory(isSelected ? null : category.name)}
                >
                  <CardContent className="p-4 text-center">
                    <div className={`w-12 h-12 ${category.color} rounded-xl flex items-center justify-center mx-auto mb-3 shadow-soft`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <p className="font-medium text-sm">{category.name}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="hover:shadow-strong transition-all duration-300 bg-white/90 backdrop-blur-sm border-0 shadow-medium">
              <div className="aspect-video overflow-hidden rounded-t-lg">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg">{product.name}</CardTitle>
                  <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                    {product.category}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{product.description}</p>
              </CardHeader>

              <CardContent className="pt-0">
                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Vendeur</span>
                    <span className="font-medium">{product.seller}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Quantité</span>
                    <span className="font-medium">{product.quantity}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="h-3 w-3" />
                      {product.location}
                    </div>
                    <span className="font-semibold text-green-600">{product.price}</span>
                  </div>
                  
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    {product.date}
                  </div>
                </div>

                <Button
                  onClick={() => handleContactVendor(product)}
                  className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-soft hover:shadow-medium transition-all duration-200"
                >
                  Voir contact du vendeur
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="h-12 w-12 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Aucun produit trouvé</h3>
            <p className="text-muted-foreground">
              Essayez de modifier vos critères de recherche ou revenez plus tard.
            </p>
          </div>
        )}


        {/* Payment Modal */}
        <Dialog open={isPaymentModalOpen} onOpenChange={setIsPaymentModalOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Accès aux coordonnées du vendeur</DialogTitle>
            </DialogHeader>
            {selectedProduct && (
              <div className="space-y-6">
                <div className="text-center p-4 bg-orange-50 border border-orange-200 rounded-lg">
                  <h3 className="font-semibold text-orange-900 mb-2">💰 Paiement requis</h3>
                  <p className="text-sm text-orange-700">
                    Accédez aux coordonnées du vendeur après un paiement de <strong>500 FCFA</strong>
                  </p>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Produit sélectionné:</h4>
                  <p className="text-sm font-medium">{selectedProduct.name}</p>
                  <p className="text-sm text-muted-foreground">{selectedProduct.seller} • {selectedProduct.location}</p>
                  <p className="text-sm font-medium text-green-600">{selectedProduct.price}</p>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold">Choisir un moyen de paiement:</h4>
                  
                  <Button 
                    className="w-full justify-start bg-orange-500 hover:bg-orange-600 text-white"
                    onClick={() => handlePayment('Orange Money')}
                  >
                    <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center mr-3">
                      <span className="text-orange-500 font-bold text-sm">OM</span>
                    </div>
                    Orange Money - 500 FCFA
                  </Button>

                  <Button 
                    className="w-full justify-start bg-blue-500 hover:bg-blue-600 text-white"
                    onClick={() => handlePayment('Wave Money')}
                  >
                    <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center mr-3">
                      <span className="text-blue-500 font-bold text-sm">WM</span>
                    </div>
                    Wave Money - 500 FCFA
                  </Button>

                  <Button 
                    className="w-full justify-start bg-green-500 hover:bg-green-600 text-white"
                    onClick={() => handlePayment('Free Money')}
                  >
                    <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center mr-3">
                      <span className="text-green-500 font-bold text-sm">FM</span>
                    </div>
                    Free Money - 500 FCFA
                  </Button>
                </div>

                <div className="text-center">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setIsPaymentModalOpen(false)}
                  >
                    Annuler
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Contact Modal (After Payment) */}
        <Dialog open={isContactModalOpen} onOpenChange={setIsContactModalOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>✅ Coordonnées du Vendeur</DialogTitle>
            </DialogHeader>
            {selectedProduct && (
              <div className="space-y-4">
                <div className="text-center p-4 bg-green-50 border border-green-200 rounded-lg">
                  <h3 className="font-semibold text-green-900 mb-1">Accès débloqué!</h3>
                  <p className="text-sm text-green-700">Vous pouvez maintenant contacter le vendeur</p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-light rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-white font-bold text-lg">
                      {selectedProduct.seller.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <h3 className="font-semibold text-lg">{selectedProduct.seller}</h3>
                  <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    {selectedProduct.location}
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Produit demandé:</h4>
                  <p className="text-sm font-medium">{selectedProduct.name}</p>
                  <p className="text-sm font-medium text-green-600">{selectedProduct.price}</p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <span className="text-sm font-medium">📞 Téléphone:</span>
                    <span className="font-semibold">{selectedProduct.phone}</span>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button 
                      className="flex-1 bg-green-600 hover:bg-green-700"
                      onClick={() => window.open(`tel:${selectedProduct.phone}`)}
                    >
                      <Phone className="h-4 w-4 mr-2" />
                      Appeler
                    </Button>
                    <Button 
                      className="flex-1 bg-green-500 hover:bg-green-600"
                      onClick={() => window.open(`https://wa.me/${selectedProduct.phone.replace(/[^\d]/g, '')}?text=Bonjour, je suis intéressé par votre produit: ${selectedProduct.name}`)}
                    >
                      <MessageCircle className="h-4 w-4 mr-2" />
                      WhatsApp
                    </Button>
                  </div>
                </div>

                <div className="text-center">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setIsContactModalOpen(false)}
                  >
                    Fermer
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

export default BuyerMarketplace;
