import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { ShoppingCart, Store, Star, MapPin, Phone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import AuthModal from "@/components/AuthModal";
import { User, LogOut } from "lucide-react";
import farmerAmadou from "@/assets/farmer-amadou.jpg";
import womanFatou from "@/assets/woman-fatou.jpg";
import manMoussa from "@/assets/man-moussa.jpg";
import vegetablesImg from "@/assets/vegetables.jpg";
import riceImg from "@/assets/rice.jpg";

const Index = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [redirectTo, setRedirectTo] = useState<string | undefined>();

  const testimonials = [
    {
      name: "Amadou Diallo",
      location: "Thiès",
      text: "Grâce à Louma Link, j'ai vendu toute ma récolte de mil en moins d'une semaine !",
      rating: 5,
      product: "Mil",
      avatar: farmerAmadou
    },
    {
      name: "Fatou Seck", 
      location: "Kaolack",
      text: "Application très pratique pour trouver des produits frais près de chez moi.",
      rating: 5,
      product: "Légumes",
      avatar: womanFatou
    },
    {
      name: "Moussa Ba",
      location: "Saint-Louis", 
      text: "Le système de traçabilité me rassure sur la qualité des produits.",
      rating: 5,
      product: "Riz",
      avatar: manMoussa
    }
  ];

  const handleCardClick = (path: string) => {
    if (isAuthenticated) {
      // Always redirect to appropriate dashboard based on user type and card clicked
      if (path === '/acheter') {
        navigate('/buyer/marketplace');
      } else if (path === '/vendre') {
        navigate('/vendor/produits');
      } else {
        navigate(path);
      }
    } else {
      setRedirectTo(path);
      setShowAuthModal(true);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-yellow-50">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-sm border-b sticky top-0 z-50 shadow-soft">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-light rounded-xl flex items-center justify-center shadow-medium">
                <Store className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Louma Link</h1>
                <p className="text-sm text-muted-foreground">Le marché en poche, partout au Sénégal</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              {isAuthenticated && user ? (
                <>
                  <div className="text-right">
                    <p className="text-sm font-medium text-foreground">{user.name}</p>
                    <p className="text-xs text-muted-foreground">{user.type === 'seller' ? 'Vendeur' : 'Acheteur'}</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={logout}
                    className="flex items-center gap-2"
                  >
                    <LogOut className="h-4 w-4" />
                    Se déconnecter
                  </Button>
                </>
              ) : (
                <Button
                  variant="default"
                  size="sm"
                  onClick={() => setShowAuthModal(true)}
                  className="flex items-center gap-2"
                >
                  <User className="h-4 w-4" />
                  Se connecter
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="mb-8">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Que souhaitez-vous faire ?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Connectez-vous directement avec les producteurs et acheteurs du Sénégal
            </p>
          </div>

          {/* Action Cards */}
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto mb-16">
            <Card 
              className="group hover:shadow-lg transition-all duration-300 cursor-pointer border-2 hover:border-primary/50 bg-green-50/80 backdrop-blur-sm relative overflow-hidden active:scale-95 hover:scale-105 hover:-translate-y-2 transform"
              onClick={() => handleCardClick('/acheter')}
            >
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-30 group-hover:opacity-40 transition-opacity duration-300"
                style={{ backgroundImage: `url(${vegetablesImg})` }}
              />
              <CardContent className="p-8 text-center relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-light rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <ShoppingCart className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3">ACHETER</h3>
                <p className="text-muted-foreground mb-6">
                  Trouvez des produits frais directement chez les producteurs
                </p>
                <Button size="lg" className="w-full bg-gradient-to-r from-primary to-primary-light hover:from-primary-dark hover:to-primary text-white">
                  Parcourir les produits
                </Button>
              </CardContent>
            </Card>

            <Card 
              className="group hover:shadow-lg transition-all duration-300 cursor-pointer border-2 hover:border-secondary/50 bg-green-50/80 backdrop-blur-sm relative overflow-hidden active:scale-95 hover:scale-105 hover:-translate-y-2 transform"
              onClick={() => handleCardClick('/vendre')}
            >
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-30 group-hover:opacity-40 transition-opacity duration-300"
                style={{ backgroundImage: `url(${riceImg})` }}
              />
              <CardContent className="p-8 text-center relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-secondary to-secondary-light rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Store className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3">VENDRE</h3>
                <p className="text-muted-foreground mb-6">
                  Vendez vos produits agricoles à des acheteurs sérieux
                </p>
                <Button size="lg" className="w-full bg-gradient-to-r from-secondary to-secondary-light hover:from-earth-dark hover:to-secondary text-white">
                  Publier une annonce
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-4 bg-white/60 backdrop-blur-sm">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-foreground mb-4">
              Ce que disent nos utilisateurs
            </h3>
            <p className="text-muted-foreground text-lg">
              Découvrez les témoignages de notre communauté
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-white/90 border-0 shadow-medium hover:shadow-strong transition-all duration-300 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-6 italic text-sm leading-relaxed">
                    "{testimonial.text}"
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary/20">
                        <img 
                          src={testimonial.avatar} 
                          alt={testimonial.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground text-sm">{testimonial.name}</p>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          {testimonial.location}
                        </div>
                      </div>
                    </div>
                    <Badge variant="secondary" className="bg-primary/10 text-primary text-xs">
                      {testimonial.product}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-white py-8 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                  <Store className="h-5 w-5" />
                </div>
                <span className="font-bold text-lg">Louma Link</span>
              </div>
              <p className="text-white/80">
                Le marché en poche, partout au Sénégal
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <div className="space-y-2 text-white/80">
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  <span>+221 XX XXX XX XX</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span>Dakar, Sénégal</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <div className="space-y-2 text-white/80">
                <p>Achat de produits agricoles</p>
                <p>Vente directe producteur</p>
                <p>Traçabilité des produits</p>
              </div>
            </div>
          </div>
          <div className="border-t border-white/20 mt-8 pt-8 text-center text-white/60">
            <p>&copy; 2024 Louma Link. Tous droits réservés.</p>
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      <AuthModal 
        isOpen={showAuthModal} 
        onClose={() => setShowAuthModal(false)} 
        redirectTo={redirectTo}
      />
    </div>
  );
};

export default Index;