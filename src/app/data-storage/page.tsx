import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { File, Clock, CheckCircle, XCircle } from "lucide-react";

const storedFiles = [
  { name: "sample_01.csv", size: "1.2 MB", date: "2023-10-26", status: "Processed" },
  { name: "sample_02.mzML", size: "15.8 MB", date: "2023-10-25", status: "Processing" },
  { name: "standard_mix.csv", size: "850 KB", date: "2023-10-24", status: "Processed" },
  { name: "blank_run.raw", size: "22.1 MB", date: "2023-10-23", status: "Error" },
  { name: "calibration_curve.csv", size: "2.5 MB", date: "2023-10-22", status: "Processed" },
];

const statusIcons = {
    "Processed": <CheckCircle className="h-4 w-4 text-green-500" />,
    "Processing": <Clock className="h-4 w-4 text-yellow-500 animate-spin" />,
    "Error": <XCircle className="h-4 w-4 text-red-500" />,
}

export default function DataStoragePage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Cloud Data Storage</CardTitle>
        <CardDescription>Securely manage your chromatography data, analysis parameters, and reports.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>File Name</TableHead>
              <TableHead>Size</TableHead>
              <TableHead>Date Uploaded</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {storedFiles.map((file) => (
              <TableRow key={file.name}>
                <TableCell className="font-medium">
                  <div className="flex items-center gap-2">
                    <File className="h-4 w-4 text-muted-foreground" />
                    <span>{file.name}</span>
                  </div>
                </TableCell>
                <TableCell>{file.size}</TableCell>
                <TableCell>{file.date}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    {statusIcons[file.status as keyof typeof statusIcons]}
                    <Badge variant={
                        file.status === 'Processed' ? 'outline' 
                        : file.status === 'Processing' ? 'secondary' 
                        : 'destructive'
                    }>
                        {file.status}
                    </Badge>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
