import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Camera, Upload } from "lucide-react";
import { useNavigate } from "react-router-dom";
import CameraCapture from "@/components/CameraCapture";
import ImageCropper from "@/components/ImageCropper";
import { toast } from "sonner";

const ScanPage = () => {
  const navigate = useNavigate();
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [showCamera, setShowCamera] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleCapture = (imageData: string) => {
    setCapturedImage(imageData);
    setShowCamera(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setCapturedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCropComplete = (rollNumber: string) => {
    navigate('/entry', { state: { rollNumber } });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-accent/10">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button variant="outline" size="icon" onClick={() => navigate('/')}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Scan ID Card</h1>
            <p className="text-muted-foreground">Capture or upload a student ID card</p>
          </div>
        </div>

        {!capturedImage && !showCamera && (
          <div className="space-y-4">
            <Card className="p-8 text-center">
              <Camera className="w-16 h-16 mx-auto mb-4 text-primary" />
              <h2 className="text-xl font-semibold mb-2">Choose Capture Method</h2>
              <p className="text-muted-foreground mb-6">
                Use your camera or upload an existing image
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg"
                  onClick={() => setShowCamera(true)}
                  className="bg-gradient-to-r from-primary to-primary-glow"
                >
                  <Camera className="w-5 h-5 mr-2" />
                  Use Camera
                </Button>
                <Button 
                  size="lg"
                  variant="outline"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload className="w-5 h-5 mr-2" />
                  Upload Image
                </Button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileUpload}
                />
              </div>
            </Card>
          </div>
        )}

        {showCamera && (
          <CameraCapture 
            onCapture={handleCapture}
            onCancel={() => setShowCamera(false)}
          />
        )}

        {capturedImage && !showCamera && (
          <ImageCropper 
            imageSrc={capturedImage}
            onCropComplete={handleCropComplete}
            onCancel={() => setCapturedImage(null)}
          />
        )}
      </div>
    </div>
  );
};

export default ScanPage;
