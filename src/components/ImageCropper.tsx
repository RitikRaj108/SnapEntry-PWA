import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Loader2, Scissors, X } from "lucide-react";
import { toast } from "sonner";
import { createWorker } from 'tesseract.js';

interface ImageCropperProps {
  imageSrc: string;
  onCropComplete: (rollNumber: string) => void;
  onCancel: () => void;
}

const ImageCropper = ({ imageSrc, onCropComplete, onCancel }: ImageCropperProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [startPoint, setStartPoint] = useState({ x: 0, y: 0 });
  const [endPoint, setEndPoint] = useState({ x: 0, y: 0 });
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      if (canvasRef.current) {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          canvas.width = img.width;
          canvas.height = img.height;
          ctx.drawImage(img, 0, 0);
          imageRef.current = img;
        }
      }
    };
    img.src = imageSrc;
  }, [imageSrc]);

  const getCanvasCoordinates = (e: React.MouseEvent | React.TouchEvent) => {
    if (!canvasRef.current) return { x: 0, y: 0 };
    
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    
    let clientX, clientY;
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }
    
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY
    };
  };

  const handleMouseDown = (e: React.MouseEvent | React.TouchEvent) => {
    const coords = getCanvasCoordinates(e);
    setStartPoint(coords);
    setEndPoint(coords);
    setIsDrawing(true);
  };

  const handleMouseMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;
    const coords = getCanvasCoordinates(e);
    setEndPoint(coords);
    redrawCanvas();
  };

  const handleMouseUp = () => {
    setIsDrawing(false);
  };

  const redrawCanvas = () => {
    if (!canvasRef.current || !imageRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(imageRef.current, 0, 0);
    
    ctx.strokeStyle = '#0EA5E9';
    ctx.lineWidth = 3;
    ctx.setLineDash([5, 5]);
    ctx.strokeRect(
      startPoint.x,
      startPoint.y,
      endPoint.x - startPoint.x,
      endPoint.y - startPoint.y
    );
    ctx.setLineDash([]);
  };

  const extractText = async () => {
    if (!canvasRef.current || !imageRef.current) return;
    
    const width = Math.abs(endPoint.x - startPoint.x);
    const height = Math.abs(endPoint.y - startPoint.y);
    
    if (width < 20 || height < 20) {
      toast.error("Please select a larger area");
      return;
    }

    setIsProcessing(true);
    
    try {
      const cropCanvas = document.createElement('canvas');
      cropCanvas.width = width;
      cropCanvas.height = height;
      const cropCtx = cropCanvas.getContext('2d');
      
      if (cropCtx) {
        cropCtx.drawImage(
          imageRef.current,
          Math.min(startPoint.x, endPoint.x),
          Math.min(startPoint.y, endPoint.y),
          width,
          height,
          0,
          0,
          width,
          height
        );
        
        const worker = await createWorker('eng');
        const { data: { text } } = await worker.recognize(cropCanvas);
        await worker.terminate();
        
        const rollNumber = text.replace(/\s+/g, '').trim();
        
        if (rollNumber) {
          onCropComplete(rollNumber);
        } else {
          toast.error("No text detected. Please try again.");
          setIsProcessing(false);
        }
      }
    } catch (error) {
      console.error("OCR Error:", error);
      toast.error("Failed to extract text. Please try again.");
      setIsProcessing(false);
    }
  };

  return (
    <Card className="p-4 space-y-4">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold">Select Roll Number Area</h3>
        <p className="text-sm text-muted-foreground">
          Draw a rectangle around the roll number on the ID card
        </p>
      </div>

      <div className="relative max-w-full overflow-auto rounded-lg border-2 border-border">
        <canvas
          ref={canvasRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onTouchStart={handleMouseDown}
          onTouchMove={handleMouseMove}
          onTouchEnd={handleMouseUp}
          className="max-w-full h-auto cursor-crosshair touch-none"
        />
      </div>

      <div className="flex gap-3">
        <Button variant="outline" onClick={onCancel} className="flex-1">
          <X className="w-4 h-4 mr-2" />
          Cancel
        </Button>
        <Button 
          onClick={extractText}
          disabled={isProcessing}
          className="flex-1 bg-gradient-to-r from-primary to-primary-glow"
        >
          {isProcessing ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Processing...
            </>
          ) : (
            <>
              <Scissors className="w-4 h-4 mr-2" />
              Extract Text
            </>
          )}
        </Button>
      </div>
    </Card>
  );
};

export default ImageCropper;
