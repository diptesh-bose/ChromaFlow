'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import type { OptimizeChromatographyMethodOutput } from "@/lib/types";
import { Lightbulb, TestTube2, Sparkles } from "lucide-react";

export function OptimizationResults({ results }: { results: OptimizeChromatographyMethodOutput }) {
  const confidencePercentage = results.confidenceScore * 100;

  return (
    <div className="mt-8 grid gap-6">
       <div className="flex items-center gap-2">
         <Sparkles className="h-5 w-5 text-primary" />
         <h2 className="text-xl font-semibold">AI-Generated Recommendations</h2>
       </div>
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <TestTube2 className="h-5 w-5 text-muted-foreground" />
            <CardTitle>Optimized Method Parameters</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <pre className="p-4 bg-muted rounded-md text-sm whitespace-pre-wrap font-code">
            {results.optimizedMethodParameters}
          </pre>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-muted-foreground" />
            <CardTitle>Explanation</CardTitle>
          </div>
          <CardDescription>The AI's reasoning behind the suggested parameters.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm leading-relaxed">{results.explanation}</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Confidence Score</CardTitle>
          <CardDescription>
            The AI's confidence in its recommendations based on the provided data.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex items-center gap-4">
          <Progress value={confidencePercentage} className="w-full" />
          <span className="font-bold text-lg text-primary">{confidencePercentage.toFixed(0)}%</span>
        </CardContent>
      </Card>
    </div>
  );
}
