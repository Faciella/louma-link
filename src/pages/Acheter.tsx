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
import { useAuth } from "@/contexts/AuthContext";
import { useProducts } from "@/contexts/ProductsContext";
import milletImg from "@/assets/millet.jpg";
import tomatoesImg from "@/assets/tomatoes.jpg";
import riceImg from "@/assets/rice.jpg";
import vegetablesImg from "@/assets/vegetables.jpg";
import cornImg from "@/assets/corn.jpg";
import carrotsOnionsImg from "@/assets/carrots-onions.jpg";
import farmerAmadou from "@/assets/farmer-amadou.jpg";
import manMoussa from "@/assets/man-moussa.jpg";
import womanFatou from "@/assets/woman-fatou.jpg";

const Acheter = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const { products } = useProducts();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  console.log('Acheter component rendering, products:', products);

  const categories = [
    { name: "Céréales", icon: Wheat, color: "bg-yellow-500" },
    { name: "Fruits", icon: Apple, color: "bg-green-500" },
    { name: "Légumes", icon: Carrot, color: "bg-orange-500" },
    { name: "Bétail", icon: Beef, color: "bg-red-500" },
  ];

  // ========================================
  // 🖼️ CUSTOMIZE YOUR PRODUCT IMAGES HERE
  // ========================================
  // Replace the image values below with your own:
  // - For local images: import them at the top and use the variable name
  // - For online images: use the direct URL as a string
  // - For your own photos: put them in src/assets/ folder and import them
  // 
  // Examples:
  // image: "https://example.com/your-image.jpg"  // Online image
  // image: myCustomImage  // Local imported image
  // 
  // 🚀 QUICK START: To use your own images:
  // 1. Put your images in src/assets/ folder
  // 2. Import them at the top: import myImage from "@/assets/my-image.jpg"
  // 3. Use them here: image: myImage
  // 
  // OR use online images directly:
  // image: "https://your-website.com/your-photo.jpg"
  // ========================================
  
  const staticProducts = [
    {
      id: 1,
      name: "Riz local de qualité",
      category: "Céréales",
      quantity: "500 kg",
      location: "Thiès",
      price: "450 FCFA/kg",
      date: "Il y a 2 jours",
      image: "https://img.passeportsante.net/1200x675/2021-05-03/i102158-riz-nu.jpg",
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
      image: tomatoesImg, // 👈 Change this to your image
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
      image: milletImg, // 👈 Change this to your image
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
    },
    {
      id: 7,
      name: "Bœufs de race locale",
      category: "Bétail",
      quantity: "5 têtes",
      location: "Tambacounda",
      price: "250,000 FCFA/tête", 
      date: "Il y a 2 heures",
      image: "https://laboucheriedelaferme.fr/234-large_default/steak-de-boeuf-bio.jpg",
      seller: "Ibrahima Sow",
      description: "Bœufs en bonne santé, âgés de 2-3 ans, parfaits pour l'élevage"
    },
    {
      id: 8,
      name: "Chèvres et moutons",
      category: "Bétail",
      quantity: "12 têtes",
      location: "Kolda",
      price: "45,000 FCFA/tête", 
      date: "Il y a 6 heures",
      image: "https://storage.sbg.cloud.ovh.net/v1/AUTH_dd430e2a89404e97bf6a772afa5dd938/2als-production-public/producer_photo/1464922269.8535.jpg",
      seller: "Mariama Diallo",
      description: "Petit bétail de qualité, idéal pour les fêtes et cérémonies"
    },
    {
      id: 9,
      name: "Mangues de Keur Moussa",
      category: "Fruits",
      quantity: "300 kg",
      location: "Thiès",
      price: "800 FCFA/kg", 
      date: "Il y a 1 heure",
      image: "https://res-5.cloudinary.com/hv9ssmzrz/image/fetch/s--dyKZkEL0--/c_fill,f_auto,h_600,q_auto,w_800/https://images-ca-1-0-1-eu.s3-eu-west-1.amazonaws.com/photos/original/784/mangue-produit-AdobeStock_305939384.jpg?_a=BACCg+GT",
      seller: "Papa Samba",
      description: "Mangues sucrées et juteuses, récolte de la semaine"
    },
    {
      id: 10,
      name: "Bananes plantains",
      category: "Fruits",
      quantity: "200 kg",
      location: "Ziguinchor",
      price: "600 FCFA/kg", 
      date: "Il y a 3 heures",
      image: "https://woody.cloudly.space/app/uploads/martinique-tour/2024/11/thumbs/marche-bananeplantain-fruit-martinique-1920x960.webp",
      seller: "Aminata Camara",
      description: "Bananes plantains mûres, parfaites pour la cuisine"
    },
    {
      id: 11,
      name: "Oranges de Casamance",
      category: "Fruits",
      quantity: "150 kg",
      location: "Kolda",
      price: "700 FCFA/kg", 
      date: "Il y a 5 heures",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTruadskEo8oLM6kAYY5av1k9Y_WdZ1xjRqOnI3x_01GHNOvRlE5lpxBDRIsxuJ7gkAgLg&usqp=CAU",
      seller: "Ousmane Faye",
      description: "Oranges juteuses et vitaminées, récolte fraîche"
    },
    {
      id: 12,
      name: "Vaches laitières",
      category: "Bétail",
      quantity: "3 têtes",
      location: "Diourbel",
      price: "180,000 FCFA/tête", 
      date: "Il y a 4 heures",
      image: "https://actu.rts.sn/wp-content/uploads/2025/02/WhatsApp-Image-2025-02-25-at-17.12.14-1024x681.jpeg",
      seller: "Modou Diagne",
      description: "Vaches laitières productives, avec certificats de santé"
    }
  ];

  // Combine static products with dynamic products from context (products published by vendors)
  const dynamicProducts = products.map(product => ({
    id: product.id,
    name: product.name,
    category: product.category,
    quantity: product.quantity,
    location: product.location,
    price: product.price || 'Négociable',
    date: `Il y a ${Math.floor((new Date().getTime() - new Date(product.createdAt).getTime()) / (1000 * 60 * 60 * 24))} jours`,
    image: product.images.length > 0 ? product.images[0] : vegetablesImg,
    seller: product.sellerName,
    description: product.description
  }));

  // Show dynamic products first (real vendor products), then static products
  const allProducts = [...dynamicProducts, ...staticProducts];
  console.log('Acheter page - staticProducts:', staticProducts.length, 'dynamicProducts:', dynamicProducts.length, 'allProducts:', allProducts.length);

  const filteredProducts = allProducts.filter(product => {
    const matchesCategory = !selectedCategory || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleContactSeller = (productId: string | number) => {
    if (isAuthenticated) {
      navigate(`/contact-vendeur/${productId}`);
    } else {
      // Show a message encouraging login
      alert('Veuillez vous connecter pour contacter le vendeur. Cliquez sur "Se connecter" en haut de la page.');
    }
  };

  // Simple fallback if there's an error
  if (!products && !staticProducts) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-yellow-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Chargement...</h1>
          <p>Veuillez patienter pendant le chargement des produits.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-yellow-50">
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
        {/* Authentication Banner */}
        {!isAuthenticated && (
          <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-blue-900">Connectez-vous pour une meilleure expérience</h3>
                <p className="text-sm text-blue-700">Accédez à votre profil, sauvegardez vos favoris et contactez directement les vendeurs.</p>
              </div>
              <Button 
                onClick={() => navigate('/')}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                Se connecter
              </Button>
            </div>
          </div>
        )}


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
        {allProducts.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="h-12 w-12 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Chargement des produits...</h3>
            <p className="text-muted-foreground">
              Veuillez patienter pendant que nous chargeons les produits disponibles.
            </p>
          </div>
        )}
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
                    <span className="text-sm text-muted-foreground">Quantité</span>
                    <span className="font-medium">{product.quantity}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="h-3 w-3" />
                      {product.location}
                    </div>
                    <span className="font-semibold text-blue-600">{product.price}</span>
                  </div>
                  
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    {product.date}
                  </div>
                </div>

                <Button
                  onClick={() => handleContactSeller(product.id)}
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
      </div>
    </div>
  );
};

export default Acheter;