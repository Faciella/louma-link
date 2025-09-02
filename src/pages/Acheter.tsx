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
import milletImg from "@/assets/millet.jpg";
import tomatoesImg from "@/assets/tomatoes.jpg";
import riceImg from "@/assets/rice.jpg";
import vegetablesImg from "@/assets/vegetables.jpg";
import cornImg from "@/assets/corn.jpg";
import carrotsOnionsImg from "@/assets/carrots-onions.jpg";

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
      image: riceImg,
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
      image: tomatoesImg,
      seller: "Fatou Seck",
      description: "Tomates de saison, parfaites pour la transformation"
    },
    {
      id: 3,
      name: "Mil doré premium",
      category: "Céréales",
      quantity: "300 kg", 
      location: "Casamance",
      price: "400 FCFA/kg",
      date: "Il y a 3 heures",
      image: milletImg,
      seller: "Moussa Ba",
      description: "Mil de haute qualité, idéal pour la transformation"
    },
    {
      id: 4,
      name: "Légumes variés",
      category: "Légumes",
      quantity: "150 kg",
      location: "Podor",
      price: "250 FCFA/kg", 
      date: "Il y a 5 heures",
      image: vegetablesImg,
      seller: "Aïssatou Diop",
      description: "Mélange de légumes frais de saison"
    },
    {
      id: 5,
      name: "Maïs grain sec",
      category: "Céréales",
      quantity: "400 kg",
      location: "Kaffrine",
      price: "350 FCFA/kg", 
      date: "Il y a 1 jour",
      image: cornImg,
      seller: "Omar Ndiaye",
      description: "Maïs de qualité supérieure, bien conservé"
    },
    {
      id: 6,
      name: "Carottes et oignons",
      category: "Légumes",
      quantity: "250 kg",
      location: "Louga",
      price: "280 FCFA/kg", 
      date: "Il y a 4 heures",
      image: carrotsOnionsImg,
      seller: "Binta Fall",
      description: "Carottes et oignons frais, directement du champ"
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
    <div className="min-h-screen bg-gradient-to-br from-background via-agricultural/5 to-secondary/5">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-sm border-b sticky top-0 z-50 shadow-soft">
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
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary-light rounded-lg flex items-center justify-center shadow-medium">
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
                  className={`cursor-pointer transition-all duration-200 hover:shadow-medium backdrop-blur-sm ${
                    isSelected ? 'ring-2 ring-primary bg-primary/10 shadow-medium' : 'hover:bg-white/80 bg-white/60'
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
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    {product.category}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{product.description}</p>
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
                  className="w-full bg-gradient-to-r from-primary to-primary-light hover:from-primary-dark hover:to-primary text-white shadow-soft hover:shadow-medium transition-all duration-200"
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