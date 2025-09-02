import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";
import { 
  ArrowLeft, 
  Search, 
  MapPin, 
  Calendar, 
  Eye, 
  Wheat, 
  Apple, 
  Carrot, 
  Beef,
  Filter
} from "lucide-react";
import { useState } from "react";

const Acheter = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { name: "Céréales", icon: Wheat, color: "bg-agricultural" },
    { name: "Fruits", icon: Apple, color: "bg-secondary" },
    { name: "Légumes", icon: Carrot, color: "bg-primary" },
    { name: "Bétail", icon: Beef, color: "bg-earth-dark" },
  ];

  const products = [
    {
      id: 1,
      name: "Riz local de qualité",
      category: "Céréales",
      quantity: "500 kg",
      location: "Thiès",
      price: "450 FCFA/kg",
      date: "Il y a 2 jours",
      image: "/api/placeholder/300/200",
      seller: "Amadou Diallo",
      description: "Riz cultivé sans pesticides, récolte récente"
    },
    {
      id: 2,
      name: "Tomates fraîches",
      category: "Légumes", 
      quantity: "200 kg",
      location: "Niayes",
      price: "300 FCFA/kg",
      date: "Il y a 1 jour",
      image: "/api/placeholder/300/200",
      seller: "Fatou Seck",
      description: "Tomates de saison, parfaites pour la transformation"
    },
    {
      id: 3,
      name: "Mangues Kent",
      category: "Fruits",
      quantity: "100 kg", 
      location: "Casamance",
      price: "800 FCFA/kg",
      date: "Il y a 3 heures",
      image: "/api/placeholder/300/200",
      seller: "Moussa Ba",
      description: "Mangues sucrées, calibre export"
    },
    {
      id: 4,
      name: "Oignons violets",
      category: "Légumes",
      quantity: "300 kg",
      location: "Podor",
      price: "250 FCFA/kg", 
      date: "Il y a 5 heures",
      image: "/api/placeholder/300/200",
      seller: "Aïssatou Diop",
      description: "Oignons de conservation, très bonne qualité"
    }
  ];

  const filteredProducts = products.filter(product => {
    const matchesCategory = !selectedCategory || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleContactSeller = (productId: number) => {
    navigate(`/contact-vendeur/${productId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-green-50/30 to-orange-50/20">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-sm border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/')}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Retour
            </Button>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary-light rounded-lg flex items-center justify-center">
                <Eye className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-foreground">Acheter des produits</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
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
                  className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                    isSelected ? 'ring-2 ring-primary bg-primary/5' : 'hover:bg-white/80'
                  }`}
                  onClick={() => setSelectedCategory(isSelected ? null : category.name)}
                >
                  <CardContent className="p-4 text-center">
                    <div className={`w-12 h-12 ${category.color} rounded-xl flex items-center justify-center mx-auto mb-3`}>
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
            <Card key={product.id} className="hover:shadow-lg transition-shadow bg-white">
              <div className="aspect-video bg-gradient-to-br from-primary/5 to-secondary/5 flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Wheat className="h-8 w-8 text-primary" />
                  </div>
                  <p className="text-sm">Photo du produit</p>
                </div>
              </div>
              
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg">{product.name}</CardTitle>
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    {product.category}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{product.description}</p>
              </CardHeader>

              <CardContent className="pt-0">
                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Quantité</span>
                    <span className="font-medium">{product.quantity}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="h-3 w-3" />
                      {product.location}
                    </div>
                    <span className="font-semibold text-primary">{product.price}</span>
                  </div>
                  
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    {product.date}
                  </div>
                </div>

                <Button
                  onClick={() => handleContactSeller(product.id)}
                  className="w-full bg-gradient-to-r from-primary to-primary-light hover:from-primary-dark hover:to-primary text-white"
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
      </div>
    </div>
  );
};

export default Acheter;