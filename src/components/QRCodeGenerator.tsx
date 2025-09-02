import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { QrCode, Download, Share } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface QRCodeGeneratorProps {
  productId: string;
  productName: string;
  productData?: {
    origin: string;
    producer: string;
    harvestDate: string;
    treatments: string[];
    certifications?: string[];
  };
}

const QRCodeGenerator = ({ productId, productName, productData }: QRCodeGeneratorProps) => {
  const { toast } = useToast();

  // Mock QR code data - in real app, this would be generated
  const qrData = {
    productId,
    traceabilityUrl: `https://loumalink.sn/trace/${productId}`,
    ...productData
  };

  const handleDownloadQR = () => {
    toast({
      title: "QR Code téléchargé",
      description: "Le QR Code de traçabilité a été téléchargé avec succès.",
    });
  };

  const handleShareQR = () => {
    if (navigator.share) {
      navigator.share({
        title: `Traçabilité - ${productName}`,
        text: "Scannez ce QR code pour voir l'itinéraire de ce produit",
        url: qrData.traceabilityUrl
      });
    } else {
      navigator.clipboard.writeText(qrData.traceabilityUrl);
      toast({
        title: "Lien copié",
        description: "Le lien de traçabilité a été copié dans le presse-papiers.",
      });
    }
  };

  return (
    <Card className="bg-white shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <QrCode className="h-5 w-5 text-primary" />
          QR Code de Traçabilité
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-center">
          {/* Mock QR Code Display */}
          <div className="w-48 h-48 bg-white border-2 border-primary/20 rounded-lg flex items-center justify-center mx-auto mb-4">
            <div className="text-center">
              <QrCode className="h-24 w-24 text-primary mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">QR Code</p>
              <p className="text-xs text-muted-foreground">ID: {productId}</p>
            </div>
          </div>

          <div className="space-y-3 mb-6">
            <h3 className="font-semibold">{productName}</h3>
            <p className="text-sm text-muted-foreground">
              Scannez ce code pour accéder à l'historique complet du produit
            </p>
          </div>

          {/* Traceability Info Preview */}
          {productData && (
            <div className="bg-primary/5 rounded-lg p-4 mb-6 text-left">
              <h4 className="font-medium mb-3 text-center">Informations de traçabilité</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Origine:</span>
                  <span>{productData.origin}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Producteur:</span>
                  <span>{productData.producer}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Récolte:</span>
                  <span>{productData.harvestDate}</span>
                </div>
                {productData.treatments.length > 0 && (
                  <div>
                    <span className="text-muted-foreground">Traitements:</span>
                    <ul className="mt-1 space-y-1">
                      {productData.treatments.map((treatment, index) => (
                        <li key={index} className="text-xs bg-white rounded px-2 py-1">
                          {treatment}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="outline"
              onClick={handleDownloadQR}
              className="flex items-center gap-2"
            >
              <Download className="h-4 w-4" />
              Télécharger
            </Button>
            <Button
              onClick={handleShareQR}
              className="flex items-center gap-2 bg-gradient-to-r from-primary to-primary-light hover:from-primary-dark hover:to-primary text-white"
            >
              <Share className="h-4 w-4" />
              Partager
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default QRCodeGenerator;