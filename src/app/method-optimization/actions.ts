'use server';

import { optimizeChromatographyMethod } from '@/ai/flows/optimize-chromatography-method';
import type { OptimizeChromatographyMethodInput, OptimizeChromatographyMethodOutput } from '@/lib/types';
import { z } from 'zod';

const formSchema = z.object({
    chromatographyData: z.string().min(10, "Please provide more details about your chromatography data."),
    experimentalParameters: z.string().min(10, "Please describe the experimental parameters."),
    historicalData: z.string().optional(),
    optimizationGoals: z.string().min(10, "Please specify your optimization goals."),
});

type FormState = {
    message: string;
    data?: OptimizeChromatographyMethodOutput;
    issues?: string[];
};

export async function runOptimization(
    prevState: FormState,
    formData: FormData
): Promise<FormState> {
    const validatedFields = formSchema.safeParse({
        chromatographyData: formData.get('chromatographyData'),
        experimentalParameters: formData.get('experimentalParameters'),
        historicalData: formData.get('historicalData'),
        optimizationGoals: formData.get('optimizationGoals'),
    });

    if (!validatedFields.success) {
        return {
            message: "Validation failed. Please check your inputs.",
            issues: validatedFields.error.issues.map((issue) => issue.message),
        };
    }
    
    const inputData: OptimizeChromatographyMethodInput = validatedFields.data;

    try {
        const result = await optimizeChromatographyMethod(inputData);
        return { message: "Optimization successful.", data: result };
    } catch (error) {
        console.error(error);
        const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
        return { message: `An unexpected error occurred: ${errorMessage}` };
    }
}
