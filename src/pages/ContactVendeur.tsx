import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate, useParams } from "react-router-dom";
import { 
  ArrowLeft, 
  Shield, 
  CreditCard, 
  Phone, 
  MessageCircle,
  MapPin,
  CheckCircle,
  Smartphone
} from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const ContactVendeur = () => {
  const navigate = useNavigate();
  const { productId } = useParams();
  const { toast } = useToast();
  const [paymentStep, setPaymentStep] = useState<'info' | 'payment' | 'success'>('info');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>('');

  // Mock product data - in real app, fetch based on productId
  const product = {
    id: parseInt(productId || '1'),
    name: "Riz local de qualité",
    category: "Céréales",
    quantity: "500 kg",
    location: "Thiès",
    price: "450 FCFA/kg",
    seller: "Amadou Diallo",
    description: "Riz cultivé sans pesticides, récolte récente"
  };

  const paymentMethods = [
    { id: 'wave', name: 'Wave', logo: '📱', color: 'bg-blue-500' },
    { id: 'orange', name: 'Orange Money', logo: '🟠', color: 'bg-orange-500' },
    { id: 'free', name: 'Free Money', logo: '🔵', color: 'bg-indigo-500' },
  ];

  const handlePayment = () => {
    if (!selectedPaymentMethod) {
      toast({
        title: "Méthode de paiement requise",
        description: "Veuillez sélectionner une méthode de paiement.",
        variant: "destructive"
      });
      return;
    }

    // Simulate payment processing
    toast({
      title: "Paiement en cours...",
      description: "Veuillez patienter pendant le traitement du paiement.",
    });

    setTimeout(() => {
      setPaymentStep('success');
      toast({
        title: "Paiement réussi !",
        description: "Vous pouvez maintenant contacter le vendeur.",
      });
    }, 2000);
  };

  const handleContactSeller = (method: 'phone' | 'whatsapp') => {
    const phoneNumber = "+221 77 123 45 67"; // Mock phone number
    
    if (method === 'phone') {
      window.location.href = `tel:${phoneNumber}`;
    } else {
      const message = encodeURIComponent(`Bonjour, je suis intéressé par votre ${product.name} (${product.quantity})`);
      window.open(`https://wa.me/${phoneNumber.replace(/\s+/g, '')}?text=${message}`, '_blank');
    }
  };

  if (paymentStep === 'success') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-agricultural/5 to-secondary/5">
        {/* Header */}
        <header className="bg-white/95 backdrop-blur-sm border-b sticky top-0 z-50 shadow-soft">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate('/acheter')}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Retour aux produits
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary-light rounded-lg flex items-center justify-center shadow-medium">
                  <Shield className="h-5 w-5 text-white" />
                </div>
                <h1 className="text-xl font-bold text-foreground">Contact du vendeur</h1>
              </div>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-8 max-w-2xl">
          <Card className="bg-white shadow-lg">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              
              <h2 className="text-2xl font-bold text-foreground mb-4">
                Paiement confirmé !
              </h2>
              
              <p className="text-muted-foreground mb-8">
                Vous pouvez maintenant contacter le vendeur pour finaliser votre achat.
              </p>

              {/* Seller Info */}
              <Card className="bg-primary/5 border-primary/20 mb-6">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-4">Informations du vendeur</h3>
                  <div className="space-y-3 text-left">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Nom:</span>
                      <span className="font-medium">{product.seller}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Téléphone:</span>
                      <span className="font-medium">+221 77 123 45 67</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Localisation:</span>
                      <span className="font-medium">{product.location}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Contact Options */}
              <div className="grid sm:grid-cols-2 gap-4">
                <Button
                  onClick={() => handleContactSeller('phone')}
                  className="bg-gradient-to-r from-primary to-primary-light hover:from-primary-dark hover:to-primary text-white flex items-center gap-2"
                >
                  <Phone className="h-4 w-4" />
                  Appeler
                </Button>
                
                <Button
                  onClick={() => handleContactSeller('whatsapp')}
                  className="bg-green-600 hover:bg-green-700 text-white flex items-center gap-2"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-agricultural/5 to-secondary/5">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-sm border-b sticky top-0 z-50 shadow-soft">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/acheter')}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Retour
            </Button>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary-light rounded-lg flex items-center justify-center shadow-medium">
                <Shield className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-foreground">Contacter le vendeur</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Product Info */}
          <div className="lg:col-span-1">
            <Card className="bg-white sticky top-24">
              <CardHeader>
                <CardTitle className="text-lg">Produit sélectionné</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <h3 className="font-semibold">{product.name}</h3>
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    {product.category}
                  </Badge>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Quantité:</span>
                      <span>{product.quantity}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Prix:</span>
                      <span className="font-medium text-primary">{product.price}</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <MapPin className="h-3 w-3" />
                      {product.location}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Payment Section */}
          <div className="lg:col-span-2">
            {paymentStep === 'info' && (
              <Card className="bg-white shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-primary" />
                    Accès aux coordonnées du vendeur
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-primary/5 border border-primary/20 rounded-lg p-6 mb-6">
                    <div className="text-center">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Shield className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="font-semibold text-lg mb-2">Paiement sécurisé requis</h3>
                      <p className="text-muted-foreground mb-4">
                        Pour protéger nos vendeurs et garantir des échanges sérieux, 
                        l'accès aux coordonnées nécessite un paiement de
                      </p>
                      <div className="text-3xl font-bold text-primary mb-4">500 FCFA</div>
                      <p className="text-sm text-muted-foreground">
                        Ce montant garantit votre engagement et protège contre les contacts non sérieux
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <Button
                      onClick={() => setPaymentStep('payment')}
                      size="lg"
                      className="bg-gradient-to-r from-primary to-primary-light hover:from-primary-dark hover:to-primary text-white px-8"
                    >
                      <CreditCard className="h-4 w-4 mr-2" />
                      Procéder au paiement
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {paymentStep === 'payment' && (
              <Card className="bg-white shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5 text-primary" />
                    Méthode de paiement
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4 mb-6">
                    <p className="text-center text-muted-foreground">
                      Choisissez votre méthode de paiement pour 500 FCFA
                    </p>
                    
                    <div className="grid gap-3">
                      {paymentMethods.map((method) => (
                        <Card
                          key={method.id}
                          className={`cursor-pointer transition-all ${
                            selectedPaymentMethod === method.id
                              ? 'ring-2 ring-primary bg-primary/5'
                              : 'hover:bg-gray-50'
                          }`}
                          onClick={() => setSelectedPaymentMethod(method.id)}
                        >
                          <CardContent className="p-4">
                            <div className="flex items-center gap-4">
                              <div className={`w-10 h-10 ${method.color} rounded-lg flex items-center justify-center text-white text-lg`}>
                                <Smartphone className="h-5 w-5" />
                              </div>
                              <div className="flex-1">
                                <p className="font-medium">{method.name}</p>
                                <p className="text-sm text-muted-foreground">Paiement mobile sécurisé</p>
                              </div>
                              {selectedPaymentMethod === method.id && (
                                <CheckCircle className="h-5 w-5 text-primary" />
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button
                      variant="outline"
                      onClick={() => setPaymentStep('info')}
                      className="flex-1"
                    >
                      Retour
                    </Button>
                    <Button
                      onClick={handlePayment}
                      className="flex-1 bg-gradient-to-r from-primary to-primary-light hover:from-primary-dark hover:to-primary text-white"
                    >
                      Payer 500 FCFA
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactVendeur;