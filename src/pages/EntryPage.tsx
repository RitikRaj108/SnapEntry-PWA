import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ArrowLeft, LogIn, LogOut, CheckCircle2 } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { toast } from "sonner";

const EntryPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [rollNumber, setRollNumber] = useState(location.state?.rollNumber || "");
  const [isLoading, setIsLoading] = useState(false);

  const handleAction = async (action: "Entry" | "Exit") => {
  if (!rollNumber.trim()) {
    toast.error("Please enter a roll number");
    return;
  }

  setIsLoading(true);

  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));

    const newLog = {
      id: Date.now(),
      rollNumber,
      action,
      timestamp: new Date().toISOString(),
    };

    // Retrieve previous logs from localStorage
    const existingLogs = JSON.parse(localStorage.getItem("attendanceLogs") || "[]");

    // Add new log and save
    const updatedLogs = [newLog, ...existingLogs];
    localStorage.setItem("attendanceLogs", JSON.stringify(updatedLogs));

    const formattedTime = new Date(newLog.timestamp).toLocaleString();
    toast.success(`${action} recorded successfully!`, {
      description: `Roll No. ${rollNumber} at ${formattedTime}`,
      duration: 3000,
    });

    // Navigate back after success
    setTimeout(() => {
      navigate('/');
    }, 1500);

  } catch (error) {
    console.error("Error logging attendance:", error);
    toast.error("Failed to log attendance. Please try again.");
  } finally {
    setIsLoading(false);
  }
};


  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-accent/10">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button variant="outline" size="icon" onClick={() => navigate('/scan')}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Log Attendance</h1>
            <p className="text-muted-foreground">Verify and submit attendance entry</p>
          </div>
        </div>

        <div className="space-y-6 animate-in fade-in slide-in-from-bottom duration-500">
          {/* Roll Number Card */}
          <Card className="p-6">
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-primary to-primary-glow mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8 text-primary-foreground" />
            </div>
            <h2 className="text-xl font-semibold text-center mb-4">
              Extracted Roll Number
            </h2>
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">
                Roll Number (Edit if needed)
              </label>
              <Input
                value={rollNumber}
                onChange={(e) => setRollNumber(e.target.value)}
                placeholder="Enter roll number"
                className="text-lg text-center font-mono tracking-wider"
              />
            </div>
          </Card>

          {/* Action Buttons */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4 text-center">
              Select Action
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <Button
                size="lg"
                onClick={() => handleAction("Entry")}
                disabled={isLoading}
                className="h-24 flex-col gap-2 bg-gradient-to-br from-primary to-primary-glow hover:opacity-90"
              >
                <LogIn className="w-6 h-6" />
                <span className="text-lg font-semibold">Entry</span>
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => handleAction("Exit")}
                disabled={isLoading}
                className="h-24 flex-col gap-2 border-2 hover:bg-destructive/10 hover:border-destructive/50"
              >
                <LogOut className="w-6 h-6" />
                <span className="text-lg font-semibold">Exit</span>
              </Button>
            </div>
          </Card>

          {/* Info */}
          <Card className="p-4 bg-muted/50">
            <p className="text-sm text-muted-foreground text-center">
              Current time: {new Date().toLocaleString()}
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default EntryPage;
