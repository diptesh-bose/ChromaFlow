'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { ChromatogramChart } from "./components/chromatogram-chart";

const reportData = [
  { compound: "Caffeine", retentionTime: 5.4, area: 120540, status: "Identified" },
  { compound: "Theophylline", retentionTime: 6.1, area: 89032, status: "Identified" },
  { compound: "Unknown A", retentionTime: 7.8, area: 15320, status: "Unknown" },
  { compound: "Paraxanthine", retentionTime: 8.5, area: 95231, status: "Identified" },
  { compound: "Unknown B", retentionTime: 9.2, area: 22109, status: "Unknown" },
];

export default function ReportsPage() {
  return (
    <div className="grid gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Analysis Report</h1>
          <p className="text-muted-foreground">Report for sample 'coffee_extract_01.csv'</p>
        </div>
        <Button>
          <Download className="mr-2 h-4 w-4" />
          Download Report
        </Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Chromatogram</CardTitle>
        </CardHeader>
        <CardContent>
            <ChromatogramChart />
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Peak Identification Results</CardTitle>
          <CardDescription>List of detected and identified compounds.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Compound</TableHead>
                <TableHead>Retention Time (min)</TableHead>
                <TableHead>Peak Area</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reportData.map((row) => (
                <TableRow key={row.compound}>
                  <TableCell className="font-medium">{row.compound}</TableCell>
                  <TableCell>{row.retentionTime}</TableCell>
                  <TableCell>{row.area.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge variant={row.status === 'Identified' ? 'default' : 'secondary'}>
                      {row.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}