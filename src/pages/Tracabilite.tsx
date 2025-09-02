import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate, useParams } from "react-router-dom";
import { 
  ArrowLeft, 
  MapPin, 
  Calendar, 
  User, 
  Sprout,
  CheckCircle,
  AlertTriangle,
  Leaf,
  Truck
} from "lucide-react";

const Tracabilite = () => {
  const navigate = useNavigate();
  const { productId } = useParams();

  // Mock product traceability data
  const traceabilityData = {
    product: {
      name: "Riz local de qualité",
      category: "Céréales",
      variety: "Riz Sahel 108",
      quantity: "500 kg",
      qrCode: productId || "RL2024001"
    },
    producer: {
      name: "Amadou Diallo",
      farm: "Ferme Diallo & Fils",
      location: "Thiès, Sénégal",
      coordinates: "14.6928° N, 16.9246° W",
      certification: "Agriculture Biologique"
    },
    cultivation: {
      plantingDate: "15 Mai 2024",
      harvestDate: "25 Septembre 2024",
      field: "Parcelle A3",
      soilType: "Sol argileux",
      irrigationMethod: "Irrigation traditionnelle"
    },
    treatments: [
      {
        date: "20 Mai 2024",
        type: "Préparation du sol",
        product: "Compost organique",
        quantity: "200 kg/ha",
        purpose: "Fertilisation naturelle"
      },
      {
        date: "10 Juin 2024", 
        type: "Traitement naturel",
        product: "Neem oil",
        quantity: "2L/ha",
        purpose: "Protection contre les insectes"
      }
    ],
    quality: {
      moistureContent: "14%",
      purity: "98%",
      grainSize: "5.2mm moyenne",
      color: "Blanc nacré",
      certification: "Sans pesticides chimiques"
    },
    journey: [
      {
        date: "25 Sept 2024",
        stage: "Récolte",
        location: "Ferme Diallo, Thiès",
        responsible: "Amadou Diallo",
        details: "Récolte manuelle, séchage au soleil"
      },
      {
        date: "28 Sept 2024",
        stage: "Traitement post-récolte",
        location: "Centre de traitement Thiès",
        responsible: "Coopérative COPRA",
        details: "Décorticage, nettoyage, tri"
      },
      {
        date: "30 Sept 2024",
        stage: "Conditionnement",
        location: "Entrepôt Thiès",
        responsible: "Amadou Diallo",
        details: "Mise en sacs de 50kg, étiquetage"
      },
      {
        date: "02 Oct 2024",
        stage: "Mise en vente",
        location: "Louma Link",
        responsible: "Amadou Diallo",
        details: "Publication sur la plateforme"
      }
    ]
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
                <Truck className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-foreground">Traçabilité du produit</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Product Header */}
        <Card className="bg-white shadow-sm mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <h2 className="text-2xl font-bold text-foreground">{traceabilityData.product.name}</h2>
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    {traceabilityData.product.category}
                  </Badge>
                </div>
                <div className="grid sm:grid-cols-2 gap-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Variété:</span>
                    <span>{traceabilityData.product.variety}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Quantité:</span>
                    <span>{traceabilityData.product.quantity}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Code QR:</span>
                    <span className="font-mono">{traceabilityData.product.qrCode}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Certification:</span>
                    <Badge variant="outline" className="text-green-600 border-green-200">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      {traceabilityData.producer.certification}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Producer Info */}
            <Card className="bg-white shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5 text-primary" />
                  Informations du producteur
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Producteur</p>
                      <p className="font-medium">{traceabilityData.producer.name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Exploitation</p>
                      <p className="font-medium">{traceabilityData.producer.farm}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-sm">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>{traceabilityData.producer.location}</span>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Coordonnées: {traceabilityData.producer.coordinates}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Cultivation Details */}
            <Card className="bg-white shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sprout className="h-5 w-5 text-primary" />
                  Détails de la culture
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-muted-foreground">Date de plantation</p>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span>{traceabilityData.cultivation.plantingDate}</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Date de récolte</p>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span>{traceabilityData.cultivation.harvestDate}</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Parcelle</p>
                      <span>{traceabilityData.cultivation.field}</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-muted-foreground">Type de sol</p>
                      <span>{traceabilityData.cultivation.soilType}</span>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Irrigation</p>
                      <span>{traceabilityData.cultivation.irrigationMethod}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Treatments */}
            <Card className="bg-white shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Leaf className="h-5 w-5 text-primary" />
                  Traitements appliqués
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {traceabilityData.treatments.map((treatment, index) => (
                    <div key={index} className="border-l-4 border-primary/20 pl-4">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-medium">{treatment.type}</span>
                        <Badge variant="outline" className="text-xs">
                          {treatment.date}
                        </Badge>
                      </div>
                      <div className="text-sm space-y-1">
                        <p><span className="text-muted-foreground">Produit:</span> {treatment.product}</p>
                        <p><span className="text-muted-foreground">Quantité:</span> {treatment.quantity}</p>
                        <p><span className="text-muted-foreground">Objectif:</span> {treatment.purpose}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quality Info */}
            <Card className="bg-white shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  Contrôle qualité
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Humidité:</span>
                    <span>{traceabilityData.quality.moistureContent}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Pureté:</span>
                    <span>{traceabilityData.quality.purity}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Taille:</span>
                    <span>{traceabilityData.quality.grainSize}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Couleur:</span>
                    <span>{traceabilityData.quality.color}</span>
                  </div>
                  <div className="pt-2 border-t">
                    <Badge variant="secondary" className="bg-green-50 text-green-700 border-green-200">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      {traceabilityData.quality.certification}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Journey Timeline */}
            <Card className="bg-white shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Truck className="h-5 w-5 text-primary" />
                  Parcours du produit
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {traceabilityData.journey.map((step, index) => (
                    <div key={index} className="relative">
                      {index < traceabilityData.journey.length - 1 && (
                        <div className="absolute left-2 top-8 w-0.5 h-8 bg-primary/20"></div>
                      )}
                      <div className="flex gap-3">
                        <div className="w-4 h-4 bg-primary rounded-full flex-shrink-0 mt-1"></div>
                        <div className="flex-1">
                          <div className="font-medium text-sm">{step.stage}</div>
                          <div className="text-xs text-muted-foreground">{step.date}</div>
                          <div className="text-xs text-muted-foreground">{step.location}</div>
                          <div className="text-xs mt-1">{step.details}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tracabilite;