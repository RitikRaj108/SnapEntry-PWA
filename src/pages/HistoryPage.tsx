import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Download, Search, Calendar } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const HistoryPage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [logs, setLogs] = useState<
    { id: number; rollNumber: string; action: string; timestamp: string }[]
  >([]);

  // ✅ Load attendance logs from localStorage
  useEffect(() => {
    const storedLogs = JSON.parse(localStorage.getItem("attendanceLogs") || "[]");
    setLogs(storedLogs);
  }, []);

  // ✅ Filter by roll number or date
  const filteredData = logs.filter((log) => {
    const matchesSearch = log.rollNumber.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDate = !dateFilter || log.timestamp.startsWith(dateFilter);
    return matchesSearch && matchesDate;
  });

  // ✅ Export data as CSV
  const downloadCSV = () => {
    const headers = ["Roll Number", "Action", "Date & Time"];
    const rows = filteredData.map((log) => [
      log.rollNumber,
      log.action,
      new Date(log.timestamp).toLocaleString(),
    ]);

    const csv = [headers, ...rows].map((row) => row.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `attendance-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-accent/10">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button variant="outline" size="icon" onClick={() => navigate("/")}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-foreground">Attendance History</h1>
            <p className="text-muted-foreground">View and export attendance logs</p>
          </div>
          <Button
            onClick={downloadCSV}
            className="bg-gradient-to-r from-secondary to-secondary/80"
          >
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
        </div>

        {/* Filters */}
        <Card className="p-4 mb-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by roll number..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="relative">
              <Calendar className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input
                type="date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </Card>

        {/* Table */}
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Roll Number</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>Date & Time</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredData.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={3}
                    className="text-center text-muted-foreground py-8"
                  >
                    No attendance logs found
                  </TableCell>
                </TableRow>
              ) : (
                filteredData.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell className="font-mono font-semibold">
                      {log.rollNumber}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={log.action === "Entry" ? "default" : "secondary"}
                        className={
                          log.action === "Entry"
                            ? "bg-gradient-to-r from-primary to-primary-glow"
                            : "bg-muted"
                        }
                      >
                        {log.action}
                      </Badge>
                    </TableCell>
                    <TableCell>{new Date(log.timestamp).toLocaleString()}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </Card>
      </div>
    </div>
  );
};

export default HistoryPage;
