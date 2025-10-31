// OptimizeChromatographyMethod Flow
'use server';
/**
 * @fileOverview This file defines a Genkit flow for optimizing chromatography methods using AI.
 *
 * - optimizeChromatographyMethod - The main function to trigger the method optimization flow.
 * - OptimizeChromatographyMethodInput - The input type for the optimizeChromatographyMethod function.
 * - OptimizeChromatographyMethodOutput - The output type for the optimizeChromatographyMethod function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema for the flow
const OptimizeChromatographyMethodInputSchema = z.object({
  chromatographyData: z.string().describe('Chromatography data in a standard format like CSV or mzML.'),
  experimentalParameters: z.string().describe('A description of the experimental parameters used in the chromatography method, such as column type, gradient, flow rate, and temperature.'),
  historicalData: z.string().optional().describe('Optional historical chromatography data for the same or similar compounds.'),
  optimizationGoals: z.string().describe('Specific goals for optimization, such as improved separation, reduced analysis time, or increased sensitivity.'),
});
export type OptimizeChromatographyMethodInput = z.infer<typeof OptimizeChromatographyMethodInputSchema>;

// Define the output schema for the flow
const OptimizeChromatographyMethodOutputSchema = z.object({
  optimizedMethodParameters: z.string().describe('AI-suggested optimized chromatography method parameters.'),
  explanation: z.string().describe('Explanation of why the AI suggests these parameters, based on the input data and optimization goals.'),
  confidenceScore: z.number().describe('A confidence score (0-1) indicating the AI agent confidence in the suggested parameters.'),
});
export type OptimizeChromatographyMethodOutput = z.infer<typeof OptimizeChromatographyMethodOutputSchema>;

// Define the main function that triggers the flow
export async function optimizeChromatographyMethod(input: OptimizeChromatographyMethodInput): Promise<OptimizeChromatographyMethodOutput> {
  return optimizeChromatographyMethodFlow(input);
}

// Define the prompt for the AI agent
const optimizeChromatographyMethodPrompt = ai.definePrompt({
  name: 'optimizeChromatographyMethodPrompt',
  input: {schema: OptimizeChromatographyMethodInputSchema},
  output: {schema: OptimizeChromatographyMethodOutputSchema},
  prompt: `You are an expert chromatography method developer. Analyze the provided chromatography data, experimental parameters, and historical data (if available) to suggest optimized method parameters that meet the specified optimization goals.

Chromatography Data: {{{chromatographyData}}}
Experimental Parameters: {{{experimentalParameters}}}
Historical Data: {{{historicalData}}}
Optimization Goals: {{{optimizationGoals}}}

Based on your analysis, provide the optimized method parameters, an explanation of why these parameters are suggested, and a confidence score (0-1) indicating your confidence in the suggestions.

Output in the following format:
Optimized Method Parameters: <optimized method parameters>
Explanation: <explanation>
Confidence Score: <confidence score>`,
});

// Define the Genkit flow
const optimizeChromatographyMethodFlow = ai.defineFlow(
  {
    name: 'optimizeChromatographyMethodFlow',
    inputSchema: OptimizeChromatographyMethodInputSchema,
    outputSchema: OptimizeChromatographyMethodOutputSchema,
  },
  async input => {
    const {output} = await optimizeChromatographyMethodPrompt(input);
    return output!;
  }
);
