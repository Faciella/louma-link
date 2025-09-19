import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Upload, MapPin, Phone, Plus, Star, Zap, X } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { useProducts } from "@/contexts/ProductsContext";
import GeolocationPicker from "@/components/GeolocationPicker";
import QRCodeGenerator from "@/components/QRCodeGenerator";
import { Badge } from "@/components/ui/badge";

const Vendre = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  const { addProduct, products } = useProducts();
  const [formData, setFormData] = useState({
    produit: "",
    categorie: "",
    quantite: "",
    localisation: "",
    adresse: "",
    prix: "",
    description: "",
    telephone: ""
  });
  const [location, setLocation] = useState<{ address: string; coordinates: { lat: number; lng: number } } | null>(null);
  const [showQRCode, setShowQRCode] = useState(false);
  const [productQRData, setProductQRData] = useState<any>(null);
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [imagePreviewUrls, setImagePreviewUrls] = useState<string[]>([]);

  const categories = [
    "Céréales",
    "Fruits", 
    "Légumes",
    "Bétail",
    "Épices et condiments",
    "Tubercules",
    "Légumineuses"
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const newFiles = Array.from(files);
      const newUrls = newFiles.map(file => URL.createObjectURL(file));
      
      setSelectedImages(prev => [...prev, ...newFiles]);
      setImagePreviewUrls(prev => [...prev, ...newUrls]);
    }
  };

  const removeImage = (index: number) => {
    setSelectedImages(prev => prev.filter((_, i) => i !== index));
    setImagePreviewUrls(prev => {
      const newUrls = [...prev];
      URL.revokeObjectURL(newUrls[index]);
      return newUrls.filter((_, i) => i !== index);
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation simple
    if (!formData.produit || !formData.categorie || !formData.quantite || !formData.telephone) {
      toast({
        title: "Champs manquants",
        description: "Veuillez remplir tous les champs obligatoires.",
        variant: "destructive"
      });
      return;
    }

    if (!user) {
      toast({
        title: "Non connecté",
        description: "Vous devez être connecté pour publier une annonce.",
        variant: "destructive"
      });
      return;
    }

    // Save product to context
    const productData = {
      name: formData.produit,
      category: formData.categorie,
      quantity: formData.quantite,
      location: formData.localisation,
      address: formData.adresse,
      price: formData.prix,
      description: formData.description,
      phone: formData.telephone,
      sellerId: user.id,
      sellerName: user.name,
      images: imagePreviewUrls,
      coordinates: location?.coordinates
    };

    addProduct(productData);

    // Generate QR code data for traceability
    const productId = `PR${Date.now()}`;
    const qrData = {
      origin: location?.address || formData.localisation,
      producer: user.name,
      harvestDate: new Date().toLocaleDateString('fr-FR'),
      treatments: ["Culture biologique"], // Mock data
      coordinates: location?.coordinates
    };

    setProductQRData({
      productId,
      productName: formData.produit,
      ...qrData
    });

    toast({
      title: "Annonce publiée avec succès !",
      description: "Votre produit est maintenant visible par les acheteurs.",
    });

    setShowQRCode(true);

    // Redirection après succès
    setTimeout(() => {
      navigate('/profile');
    }, 5000);
  };

  const handleBoostProduct = () => {
    toast({
      title: "Booster votre annonce",
      description: "Paiement de 200 FCFA pour mettre votre produit en tête de liste.",
    });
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
              <div className="w-8 h-8 bg-gradient-to-br from-secondary to-secondary-light rounded-lg flex items-center justify-center shadow-medium">
                <Plus className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-foreground">Vendre un produit</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <Card className="bg-white shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-gradient-to-br from-secondary to-secondary-light rounded flex items-center justify-center">
                    <Plus className="h-4 w-4 text-white" />
                  </div>
                  Informations sur votre produit
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Product Name */}
                  <div className="space-y-2">
                    <Label htmlFor="produit">Nom du produit *</Label>
                    <Input
                      id="produit"
                      placeholder="Ex: Riz local de qualité"
                      value={formData.produit}
                      onChange={(e) => handleInputChange('produit', e.target.value)}
                      required
                    />
                  </div>

                  {/* Category and Quantity */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="categorie">Catégorie *</Label>
                      <Select onValueChange={(value) => handleInputChange('categorie', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Choisir une catégorie" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map((cat) => (
                            <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="quantite">Quantité disponible *</Label>
                      <Input
                        id="quantite"
                        placeholder="Ex: 500 kg"
                        value={formData.quantite}
                        onChange={(e) => handleInputChange('quantite', e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  {/* Location and Address */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="localisation">Localisation *</Label>
                      <Input
                        id="localisation"
                        placeholder="Ex: Thiès"
                        value={formData.localisation}
                        onChange={(e) => handleInputChange('localisation', e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="adresse">Adresse précise</Label>
                      <Input
                        id="adresse"
                        placeholder="Ex: Marché de Thiès, avenue principale"
                        value={formData.adresse}
                        onChange={(e) => handleInputChange('adresse', e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Price and Phone */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="prix">Prix indicatif (optionnel)</Label>
                      <Input
                        id="prix"
                        placeholder="Ex: 450 FCFA/kg"
                        value={formData.prix}
                        onChange={(e) => handleInputChange('prix', e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="telephone">Numéro de téléphone *</Label>
                      <Input
                        id="telephone"
                        placeholder="Ex: +221 XX XXX XX XX"
                        value={formData.telephone}
                        onChange={(e) => handleInputChange('telephone', e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  {/* Description */}
                  <div className="space-y-2">
                    <Label htmlFor="description">Description détaillée</Label>
                    <Textarea
                      id="description"
                      placeholder="Décrivez votre produit, ses qualités, méthodes de culture..."
                      rows={4}
                      value={formData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                    />
                  </div>

                  {/* Geolocation */}
                  <GeolocationPicker
                    onLocationSelect={setLocation}
                    initialAddress={formData.localisation}
                  />

                  {/* Photo Upload */}
                  <div className="space-y-2">
                    <Label>Photos du produit</Label>
                    <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center">
                      <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-sm text-muted-foreground mb-2">
                        Glissez vos photos ici ou cliquez pour parcourir
                      </p>
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                        id="image-upload"
                      />
                      <Button 
                        variant="outline" 
                        type="button"
                        onClick={() => document.getElementById('image-upload')?.click()}
                      >
                        Choisir des fichiers
                      </Button>
                    </div>
                    
                    {/* Image Previews */}
                    {imagePreviewUrls.length > 0 && (
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
                        {imagePreviewUrls.map((url, index) => (
                          <div key={index} className="relative group">
                            <img
                              src={url}
                              alt={`Preview ${index + 1}`}
                              className="w-full h-32 object-cover rounded-lg border"
                            />
                            <Button
                              variant="destructive"
                              size="sm"
                              className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                              onClick={() => removeImage(index)}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-gradient-to-r from-secondary to-secondary-light hover:from-earth-dark hover:to-secondary text-white"
                  >
                    Publier mon annonce
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* QR Code Display after submission */}
            {showQRCode && productQRData && (
              <div className="mt-8">
                <QRCodeGenerator
                  productId={productQRData.productId}
                  productName={productQRData.productName}
                  productData={{
                    origin: productQRData.origin,
                    producer: productQRData.producer,
                    harvestDate: productQRData.harvestDate,
                    treatments: productQRData.treatments
                  }}
                />
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Boost Product Card */}
            <Card className="bg-gradient-to-br from-secondary/5 to-secondary/10 border-secondary/20">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-secondary to-secondary-light rounded-xl flex items-center justify-center">
                    <Zap className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Booster votre annonce</h3>
                    <p className="text-sm text-muted-foreground">200 FCFA</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Mettez votre produit en tête de liste pour plus de visibilité
                </p>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full border-secondary text-secondary hover:bg-secondary hover:text-white"
                  onClick={handleBoostProduct}
                >
                  Booster maintenant
                </Button>
              </CardContent>
            </Card>

            {/* Tips Card */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Star className="h-5 w-5 text-primary" />
                  <h3 className="font-semibold">Conseils pour une bonne annonce</h3>
                </div>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• Ajoutez des photos claires de vos produits</li>
                  <li>• Indiquez la quantité exacte disponible</li>
                  <li>• Mentionnez la qualité et les méthodes de culture</li>
                  <li>• Soyez précis sur votre localisation</li>
                  <li>• Répondez rapidement aux acheteurs</li>
                </ul>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Phone className="h-5 w-5 text-primary" />
                  <h3 className="font-semibold">Besoin d'aide ?</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-3">
                  Notre équipe est là pour vous accompagner
                </p>
                <Button variant="outline" size="sm" className="w-full">
                  Nous contacter
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Vendre;