import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, User, Mail, Phone, MapPin, Edit, Save, X, LogOut, Store } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useProducts } from "@/contexts/ProductsContext";
import { useToast } from "@/hooks/use-toast";

const Profile = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { getProductsBySeller, products } = useProducts();
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState(user);
  
  const userProducts = user ? getProductsBySeller(user.id) : [];
  
  // Show sample products for new sellers
  const displayProducts = user?.type === 'seller' ? (userProducts.length > 0 ? userProducts : [
    {
      id: 'sample-1',
      name: 'Riz local premium',
      category: 'Céréales',
      quantity: '500 kg',
      location: 'Thiès',
      price: '450 FCFA/kg',
      description: 'Riz de qualité supérieure, cultivé sans pesticides',
      phone: '+221 XX XXX XX XX',
      sellerId: user.id,
      sellerName: user.name,
      images: ['/placeholder.svg'],
      createdAt: new Date().toISOString(),
      status: 'active' as const
    },
    {
      id: 'sample-2',
      name: 'Tomates fraîches',
      category: 'Légumes',
      quantity: '200 kg',
      location: 'Niayes',
      price: '300 FCFA/kg',
      description: 'Tomates de saison, parfaites pour la transformation',
      phone: '+221 XX XXX XX XX',
      sellerId: user.id,
      sellerName: user.name,
      images: ['/placeholder.svg'],
      createdAt: new Date().toISOString(),
      status: 'active' as const
    }
  ]) : [];

  const handleSave = () => {
    // In a real app, this would update the user data via API
    toast({
      title: "Profil mis à jour !",
      description: "Vos informations ont été sauvegardées.",
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedUser(user);
    setIsEditing(false);
  };

  const handleLogout = () => {
    logout();
    toast({
      title: "Déconnexion réussie",
      description: "Vous avez été déconnecté avec succès.",
    });
    navigate('/');
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-yellow-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="p-8 text-center">
            <h2 className="text-xl font-semibold mb-4">Non connecté</h2>
            <p className="text-muted-foreground mb-6">
              Vous devez être connecté pour accéder à votre profil.
            </p>
            <Button onClick={() => navigate('/')}>
              Retour à l'accueil
            </Button>
          </CardContent>
        </Card>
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
                <User className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-foreground">Mon Profil</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Profile Info */}
          <div className="lg:col-span-2">
            <Card className="bg-white shadow-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-gradient-to-br from-primary to-primary-light rounded flex items-center justify-center">
                      <User className="h-4 w-4 text-white" />
                    </div>
                    Informations personnelles
                  </CardTitle>
                  {!isEditing ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setIsEditing(true)}
                      className="flex items-center gap-2"
                    >
                      <Edit className="h-4 w-4" />
                      Modifier
                    </Button>
                  ) : (
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleCancel}
                        className="flex items-center gap-2"
                      >
                        <X className="h-4 w-4" />
                        Annuler
                      </Button>
                      <Button
                        size="sm"
                        onClick={handleSave}
                        className="flex items-center gap-2"
                      >
                        <Save className="h-4 w-4" />
                        Sauvegarder
                      </Button>
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Nom complet</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="name"
                          value={editedUser?.name || ''}
                          onChange={(e) => setEditedUser(prev => prev ? { ...prev, name: e.target.value } : null)}
                          disabled={!isEditing}
                          className="pl-10"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="email"
                          type="email"
                          value={editedUser?.email || ''}
                          onChange={(e) => setEditedUser(prev => prev ? { ...prev, email: e.target.value } : null)}
                          disabled={!isEditing}
                          className="pl-10"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Téléphone</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="phone"
                          value={editedUser?.phone || ''}
                          onChange={(e) => setEditedUser(prev => prev ? { ...prev, phone: e.target.value } : null)}
                          disabled={!isEditing}
                          className="pl-10"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="location">Localisation</Label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="location"
                          value={editedUser?.location || ''}
                          onChange={(e) => setEditedUser(prev => prev ? { ...prev, location: e.target.value } : null)}
                          disabled={!isEditing}
                          className="pl-10"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Type de compte</Label>
                    <div className="flex items-center gap-2">
                      <Badge variant={user.type === 'seller' ? 'default' : 'secondary'}>
                        {user.type === 'seller' ? 'Vendeur' : 'Acheteur'}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Profile Summary */}
            <Card>
              <CardContent className="p-6">
                <div className="text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary-light rounded-full flex items-center justify-center mx-auto mb-4">
                    <User className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg">{user.name}</h3>
                  <p className="text-muted-foreground text-sm">{user.email}</p>
                  <Badge variant={user.type === 'seller' ? 'default' : 'secondary'} className="mt-2">
                    {user.type === 'seller' ? 'Vendeur' : 'Acheteur'}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Actions rapides</h3>
                <div className="space-y-3">
                  {user.type === 'seller' ? (
                    <Button 
                      variant="outline" 
                      className="w-full justify-start"
                      onClick={() => navigate('/vendre')}
                    >
                      Publier une annonce
                    </Button>
                  ) : (
                    <Button 
                      variant="outline" 
                      className="w-full justify-start"
                      onClick={() => navigate('/acheter')}
                    >
                      Parcourir les produits
                    </Button>
                  )}
                  <Button 
                    variant="outline" 
                    className="w-full justify-start"
                    onClick={() => navigate('/')}
                  >
                    Retour à l'accueil
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Logout */}
            <Card className="border-red-200">
              <CardContent className="p-6">
                <Button 
                  variant="outline" 
                  className="w-full text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300"
                  onClick={handleLogout}
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Se déconnecter
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* User's Products Section */}
        {user?.type === 'seller' ? (
          <div className="mt-8">
            <Card className="bg-white shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-gradient-to-br from-secondary to-secondary-light rounded flex items-center justify-center">
                    <Store className="h-4 w-4 text-white" />
                  </div>
                  Mes annonces ({displayProducts.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                {displayProducts.length > 0 ? (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {displayProducts.map((product) => (
                      <Card key={product.id} className="hover:shadow-medium transition-shadow">
                        {product.images.length > 0 && (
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
                            <h3 className="font-semibold text-sm">{product.name}</h3>
                            <Badge variant={product.status === 'active' ? 'default' : 'secondary'}>
                              {product.status === 'active' ? 'Actif' : product.status === 'sold' ? 'Vendu' : 'Expiré'}
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground mb-2">{product.description}</p>
                          <div className="space-y-1 text-xs">
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Quantité:</span>
                              <span>{product.quantity}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Prix:</span>
                              <span className="font-medium">{product.price || 'Négociable'}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Localisation:</span>
                              <span>{product.location}</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Store className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-2">Aucune annonce</h3>
                    <p className="text-muted-foreground mb-4">
                      Vous n'avez pas encore publié d'annonce.
                    </p>
                    <Button onClick={() => navigate('/vendre')}>
                      Publier une annonce
                    </Button>
                  </div>
                )}
                {userProducts.length === 0 && user?.type === 'seller' && (
                  <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-sm text-blue-700">
                      💡 <strong>Astuce:</strong> Les produits ci-dessus sont des exemples. Publiez votre première annonce pour voir vos vrais produits ici !
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        ) : (
          <div className="mt-8">
            <Card className="bg-white shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-gradient-to-br from-primary to-primary-light rounded flex items-center justify-center">
                    <Store className="h-4 w-4 text-white" />
                  </div>
                  Produits disponibles ({products.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                {products.length > 0 ? (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {products.slice(0, 6).map((product) => (
                      <Card key={product.id} className="hover:shadow-medium transition-shadow">
                        {product.images.length > 0 && (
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
                            <h3 className="font-semibold text-sm">{product.name}</h3>
                            <Badge variant={product.status === 'active' ? 'default' : 'secondary'}>
                              {product.status === 'active' ? 'Disponible' : product.status === 'sold' ? 'Vendu' : 'Indisponible'}
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground mb-2">{product.description}</p>
                          <div className="space-y-1 text-xs">
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Quantité:</span>
                              <span>{product.quantity}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Prix:</span>
                              <span className="font-medium">{product.price || 'Négociable'}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Localisation:</span>
                              <span>{product.location}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Vendeur:</span>
                              <span>{product.sellerName}</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Store className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-2">Aucun produit disponible</h3>
                    <p className="text-muted-foreground mb-4">
                      Aucun produit n'a été publié pour le moment.
                    </p>
                    <Button onClick={() => navigate('/acheter')}>
                      Voir tous les produits
                    </Button>
                  </div>
                )}
                {products.length > 6 && (
                  <div className="text-center mt-4">
                    <Button variant="outline" onClick={() => navigate('/acheter')}>
                      Voir tous les produits
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
