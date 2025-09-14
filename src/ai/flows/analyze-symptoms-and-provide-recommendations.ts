// Symptom Analysis flow using a keyword-based NLP.

'use server';

/**
 * @fileOverview Analyzes user-described symptoms and provides likely causes, severity assessment, and recommended actions.
 *
 * - analyzeSymptomsAndProvideRecommendations - A function that handles the symptom analysis process.
 * - AnalyzeSymptomsAndProvideRecommendationsInput - The input type for the analyzeSymptomsAndProvideRecommendations function.
 * - AnalyzeSymptomsAndProvideRecommendationsOutput - The return type for the analyzeSymptomsAndProvideRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeSymptomsAndProvideRecommendationsInputSchema = z.object({
  symptomsDescription: z
    .string()
    .describe('A description of the symptoms experienced by the user.'),
});

export type AnalyzeSymptomsAndProvideRecommendationsInput =
  z.infer<typeof AnalyzeSymptomsAndProvideRecommendationsInputSchema>;

const AnalyzeSymptomsAndProvideRecommendationsOutputSchema = z.object({
  likelyCauses: z.array(z.string()).describe('List of likely causes.'),
  severity: z
    .string()
    .describe('Severity assessment (mild, moderate, or severe).'),
  recommendedActions: z
    .array(z.string())
    .describe('List of recommended actions.'),
});

export type AnalyzeSymptomsAndProvideRecommendationsOutput =
  z.infer<typeof AnalyzeSymptomsAndProvideRecommendationsOutputSchema>;

export async function analyzeSymptomsAndProvideRecommendations(
  input: AnalyzeSymptomsAndProvideRecommendationsInput
): Promise<AnalyzeSymptomsAndProvideRecommendationsOutput> {
  return analyzeSymptomsAndProvideRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeSymptomsAndProvideRecommendationsPrompt',
  input: {
    schema: AnalyzeSymptomsAndProvideRecommendationsInputSchema,
  },
  output: {
    schema: AnalyzeSymptomsAndProvideRecommendationsOutputSchema,
  },
  prompt: `You are a medical assistant. Analyze the symptoms described by the user and provide the likely causes, severity assessment, and recommended actions.

Symptoms: {{{symptomsDescription}}}

Respond in a structured JSON format.`,
});

const analyzeSymptomsAndProvideRecommendationsFlow = ai.defineFlow(
  {
    name: 'analyzeSymptomsAndProvideRecommendationsFlow',
    inputSchema: AnalyzeSymptomsAndProvideRecommendationsInputSchema,
    outputSchema: AnalyzeSymptomsAndProvideRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
