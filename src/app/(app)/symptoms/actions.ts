'use server';

import { analyzeSymptomsAndProvideRecommendations } from '@/ai/flows/analyze-symptoms-and-provide-recommendations';
import type { AnalyzeSymptomsAndProvideRecommendationsOutput } from '@/ai/flows/analyze-symptoms-and-provide-recommendations';
import { z } from 'zod';

const inputSchema = z.object({
  symptoms: z.string().min(10, "Please describe your symptoms in more detail."),
});

export async function getSymptomAnalysis(
  prevState: any,
  formData: FormData
): Promise<{
  message: string;
  analysis?: AnalyzeSymptomsAndProvideRecommendationsOutput;
  error?: string;
}> {
  const validatedFields = inputSchema.safeParse({
    symptoms: formData.get('symptoms'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Validation failed',
      error: validatedFields.error.flatten().fieldErrors.symptoms?.[0],
    };
  }

  try {
    const output = await analyzeSymptomsAndProvideRecommendations({
      symptomsDescription: validatedFields.data.symptoms,
    });
    return { message: 'Analysis complete', analysis: output };
  } catch (e) {
    console.error(e);
    return {
      message: 'Analysis failed',
      error: 'An unexpected error occurred. Please try again.',
    };
  }
}
