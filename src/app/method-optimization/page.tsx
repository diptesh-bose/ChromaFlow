import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { OptimizationForm } from "./components/optimization-form";
import { BrainCircuit } from "lucide-react";

export default function MethodOptimizationPage() {
  return (
    <div className="grid gap-8">
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
          <BrainCircuit className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">AI-Powered Method Optimization</h1>
          <p className="text-muted-foreground">
            Leverage AI to analyze experimental parameters and suggest optimized chromatography methods.
          </p>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Optimization Parameters</CardTitle>
          <CardDescription>
            Provide your current method details and optimization goals. The more detailed your input, the better the AI's suggestions will be.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <OptimizationForm />
        </CardContent>
      </Card>
    </div>
  );
}
