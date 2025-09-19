import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/contexts/AuthContext";
import { useState } from "react";
import { User, Mail, Phone, MapPin, ShoppingBag, Edit } from "lucide-react";

const BuyerProfil = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '+221 XX XXX XX XX',
    location: 'Dakar, Sénégal',
    address: 'Plateau, Avenue Léopold Sédar Senghor',
    preferences: 'Produits biologiques, légumes frais, céréales locales',
    company: 'Restaurant Le Baobab'
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    // Save logic here
    setIsEditing(false);
  };

  return (
    <DashboardLayout title="Mon Profil" currentPage="profil">
      <div className="space-y-6">
        {/* Profile Header */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-light rounded-xl flex items-center justify-center shadow-medium">
                  <User className="h-6 w-6 text-white" />
                </div>
                Informations Personnelles
              </CardTitle>
              <Button
                variant={isEditing ? "default" : "outline"}
                onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                className="flex items-center gap-2"
              >
                <Edit className="h-4 w-4" />
                {isEditing ? 'Sauvegarder' : 'Modifier'}
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Nom complet</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  disabled={!isEditing}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  disabled={!isEditing}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Téléphone</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  disabled={!isEditing}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Localisation</Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  disabled={!isEditing}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Adresse complète</Label>
              <Input
                id="address"
                value={formData.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                disabled={!isEditing}
              />
            </div>
          </CardContent>
        </Card>

        {/* Business Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-secondary to-secondary-light rounded-xl flex items-center justify-center shadow-medium">
                <ShoppingBag className="h-6 w-6 text-white" />
              </div>
              Informations d'Achat
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="company">Entreprise/Restaurant (optionnel)</Label>
              <Input
                id="company"
                value={formData.company}
                onChange={(e) => handleInputChange('company', e.target.value)}
                disabled={!isEditing}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="preferences">Préférences d'achat</Label>
              <Textarea
                id="preferences"
                value={formData.preferences}
                onChange={(e) => handleInputChange('preferences', e.target.value)}
                disabled={!isEditing}
                rows={4}
                placeholder="Ex: Produits biologiques, légumes frais, livraison rapide..."
              />
            </div>
          </CardContent>
        </Card>

        {/* Purchase Statistics */}
        <div className="grid md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <ShoppingBag className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-lg">24</h3>
              <p className="text-sm text-muted-foreground">Commandes totales</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Mail className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-lg">54,000 FCFA</h3>
              <p className="text-sm text-muted-foreground">Total dépensé</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <User className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-lg">8</h3>
              <p className="text-sm text-muted-foreground">Vendeurs différents</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Phone className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-lg">4.9</h3>
              <p className="text-sm text-muted-foreground">Note moyenne donnée</p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Activité Récente</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                  <ShoppingBag className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">Commande livrée</p>
                  <p className="text-sm text-muted-foreground">Riz local premium - Amadou Diallo</p>
                </div>
                <span className="text-sm text-muted-foreground">Il y a 2 jours</span>
              </div>
              
              <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                  <User className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">Nouveau vendeur contacté</p>
                  <p className="text-sm text-muted-foreground">Fatou Seck - Jardins de Niayes</p>
                </div>
                <span className="text-sm text-muted-foreground">Il y a 3 jours</span>
              </div>
              
              <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center">
                  <Mail className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">Évaluation donnée</p>
                  <p className="text-sm text-muted-foreground">5 étoiles pour Moussa Ba</p>
                </div>
                <span className="text-sm text-muted-foreground">Il y a 5 jours</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Favorite Vendors */}
        <Card>
          <CardHeader>
            <CardTitle>Vendeurs Favoris</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { name: "Amadou Diallo", business: "Ferme Bio Thiès", rating: 4.8, orders: 5 },
                { name: "Fatou Seck", business: "Jardins de Niayes", rating: 4.9, orders: 3 },
                { name: "Moussa Ba", business: "Élevage Casamance", rating: 4.6, orders: 2 }
              ].map((vendor, index) => (
                <div key={index} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-light rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-sm">
                        {vendor.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm">{vendor.name}</h4>
                      <p className="text-xs text-muted-foreground">{vendor.business}</p>
                    </div>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>⭐ {vendor.rating}/5</span>
                    <span>{vendor.orders} commandes</span>
                  </div>
                  <Button size="sm" variant="outline" className="w-full mt-2 text-xs">
                    Contacter
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default BuyerProfil;
