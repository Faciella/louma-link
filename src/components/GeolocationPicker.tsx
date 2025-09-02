import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MapPin, Navigation, Check } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface GeolocationPickerProps {
  onLocationSelect: (location: { address: string; coordinates: { lat: number; lng: number } }) => void;
  initialAddress?: string;
}

const GeolocationPicker = ({ onLocationSelect, initialAddress = "" }: GeolocationPickerProps) => {
  const { toast } = useToast();
  const [address, setAddress] = useState(initialAddress);
  const [coordinates, setCoordinates] = useState<{ lat: number; lng: number } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const getCurrentLocation = () => {
    setIsLoading(true);
    
    if (!navigator.geolocation) {
      toast({
        title: "Géolocalisation non supportée",
        description: "Votre navigateur ne supporte pas la géolocalisation.",
        variant: "destructive"
      });
      setIsLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setCoordinates({ lat: latitude, lng: longitude });
        
        // Mock reverse geocoding - in real app, use a geocoding service
        const mockAddress = `${latitude.toFixed(4)}°N, ${longitude.toFixed(4)}°E`;
        setAddress(mockAddress);
        
        onLocationSelect({
          address: mockAddress,
          coordinates: { lat: latitude, lng: longitude }
        });
        
        toast({
          title: "Position obtenue",
          description: "Votre position a été détectée avec succès.",
        });
        
        setIsLoading(false);
      },
      (error) => {
        console.error("Geolocation error:", error);
        toast({
          title: "Erreur de géolocalisation",
          description: "Impossible d'obtenir votre position actuelle.",
          variant: "destructive"
        });
        setIsLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000
      }
    );
  };

  const handleAddressChange = (newAddress: string) => {
    setAddress(newAddress);
    // In a real app, you would geocode the address to get coordinates
    // For now, we'll just pass the address
    onLocationSelect({
      address: newAddress,
      coordinates: coordinates || { lat: 0, lng: 0 }
    });
  };

  return (
    <Card className="bg-white shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="h-5 w-5 text-primary" />
          Localisation du produit
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="address">Adresse</Label>
          <Input
            id="address"
            placeholder="Entrez l'adresse de votre produit"
            value={address}
            onChange={(e) => handleAddressChange(e.target.value)}
          />
          <p className="text-xs text-muted-foreground">
            Indiquez le lieu où se trouve votre produit pour faciliter les échanges
          </p>
        </div>

        <div className="flex gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={getCurrentLocation}
            disabled={isLoading}
            className="flex items-center gap-2 flex-1"
          >
            <Navigation className="h-4 w-4" />
            {isLoading ? "Localisation..." : "Ma position"}
          </Button>
          
          {coordinates && (
            <div className="flex items-center gap-1 text-sm text-green-600">
              <Check className="h-4 w-4" />
              Position détectée
            </div>
          )}
        </div>

        {coordinates && (
          <div className="bg-primary/5 rounded-lg p-3">
            <p className="text-sm font-medium mb-1">Coordonnées GPS</p>
            <p className="text-xs text-muted-foreground">
              Latitude: {coordinates.lat.toFixed(6)}°
            </p>
            <p className="text-xs text-muted-foreground">
              Longitude: {coordinates.lng.toFixed(6)}°
            </p>
          </div>
        )}

        <div className="text-xs text-muted-foreground bg-blue-50 p-3 rounded-lg">
          💡 <strong>Conseil:</strong> Une localisation précise aide les acheteurs à mieux planifier leurs déplacements et augmente vos chances de vente.
        </div>
      </CardContent>
    </Card>
  );
};

export default GeolocationPicker;