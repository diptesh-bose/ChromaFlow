'use client';

import { useFormStatus } from 'react-dom';
import { runOptimization } from '../actions';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useEffect, useActionState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { OptimizationResults } from './optimization-results';
import { Loader2 } from 'lucide-react';

const formSchema = z.object({
  chromatographyData: z.string().min(10, "Please provide more details about your chromatography data."),
  experimentalParameters: z.string().min(10, "Please describe the experimental parameters."),
  historicalData: z.string().optional(),
  optimizationGoals: z.string().min(10, "Please specify your optimization goals."),
});

type FormData = z.infer<typeof formSchema>;

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      Run Optimization
    </Button>
  );
}

export function OptimizationForm() {
  const { toast } = useToast();
  const [state, formAction] = useActionState(runOptimization, {
    message: '',
  });

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      chromatographyData: '',
      experimentalParameters: '',
      historicalData: '',
      optimizationGoals: '',
    },
  });

  useEffect(() => {
    if (state.message && state.message !== 'Optimization successful.') {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.message,
      });
      if(state.issues) {
        state.issues.forEach((issue, index) => {
            // This is a way to link form errors from server to client form
            // Not implemented for all fields to keep it simple.
        });
      }
    }
  }, [state, toast]);

  return (
    <>
      <Form {...form}>
        <form
          action={formAction}
          className="grid gap-6"
        >
          <FormField
            control={form.control}
            name="chromatographyData"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Chromatography Data</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Paste your chromatography data (e.g., peak list, retention times) or describe it."
                    className="min-h-24"
                    {...field}
                  />
                </FormControl>
                <FormDescription>
                  Provide raw data or a summary in text format.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="experimentalParameters"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Experimental Parameters</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="e.g., Column: C18, 150mm x 4.6mm, 5µm; Mobile Phase A: Water + 0.1% Formic Acid; Gradient: 5-95% B over 30 min..."
                    className="min-h-24"
                    {...field}
                  />
                </FormControl>
                 <FormDescription>
                  Describe your column type, gradient, flow rate, temperature, etc.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="historicalData"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Historical Data (Optional)</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Provide any relevant historical data for similar compounds or methods."
                    className="min-h-24"
                    {...field}
                  />
                </FormControl>
                <FormDescription>
                  This can help the AI provide more tailored recommendations.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="optimizationGoals"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Optimization Goals</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="e.g., Improve peak resolution for compounds X and Y, reduce total run time to under 15 minutes."
                    className="min-h-24"
                    {...field}
                  />
                </FormControl>
                <FormDescription>
                  What are you trying to achieve? (e.g., better separation, faster analysis).
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <SubmitButton />
        </form>
      </Form>
      {state.data && <OptimizationResults results={state.data} />}
    </>
  );
}
