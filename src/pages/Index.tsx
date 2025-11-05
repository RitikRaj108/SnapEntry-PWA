import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Camera, History, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-accent/10">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <header className="text-center mb-12 animate-in fade-in slide-in-from-top duration-700">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-primary to-primary-glow mb-4 shadow-lg">
            <CheckCircle2 className="w-10 h-10 text-primary-foreground" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-3">
            Smart ID Attendance
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Scan student ID cards to log attendance instantly with OCR technology
          </p>
        </header>

        {/* Main Actions */}
        <div className="grid md:grid-cols-2 gap-6 mb-8 animate-in fade-in slide-in-from-bottom duration-700 delay-150">
          <Card className="p-8 hover:shadow-elevated transition-all duration-300 cursor-pointer border-2 hover:border-primary/50"
                onClick={() => navigate('/scan')}>
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center shadow-lg">
                <Camera className="w-8 h-8 text-primary-foreground" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-foreground mb-2">Scan ID Card</h2>
                <p className="text-muted-foreground">
                  Use your camera to capture and process student ID cards
                </p>
              </div>
              <Button size="lg" className="w-full bg-gradient-to-r from-primary to-primary-glow hover:opacity-90">
                Start Scanning
              </Button>
            </div>
          </Card>

          <Card className="p-8 hover:shadow-elevated transition-all duration-300 cursor-pointer border-2 hover:border-secondary/50"
                onClick={() => navigate('/history')}>
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-secondary to-secondary/80 flex items-center justify-center shadow-lg">
                <History className="w-8 h-8 text-secondary-foreground" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-foreground mb-2">View History</h2>
                <p className="text-muted-foreground">
                  Access attendance logs with search and filter options
                </p>
              </div>
              <Button size="lg" variant="outline" className="w-full border-2 hover:bg-secondary/10">
                View Logs
              </Button>
            </div>
          </Card>
        </div>

        {/* Features */}
        <Card className="p-6 bg-card/50 backdrop-blur-sm animate-in fade-in slide-in-from-bottom duration-700 delay-300">
          <h3 className="text-lg font-semibold text-foreground mb-4">Key Features</h3>
          <ul className="grid md:grid-cols-2 gap-3 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
              OCR-powered roll number extraction
            </li>
            <li className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
              Entry & Exit tracking with timestamps
            </li>
            <li className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
              Real-time attendance logging
            </li>
            <li className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
              Export to CSV for records
            </li>
          </ul>
        </Card>
      </div>
    </div>
  );
};

export default Index;
