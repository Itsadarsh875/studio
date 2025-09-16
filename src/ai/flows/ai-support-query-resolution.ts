'use server';
/**
 * @fileOverview An AI-powered customer service chat flow.
 *
 * - resolveSupportQuery - A function that resolves user support queries.
 * - ResolveSupportQueryInput - The input type for the resolveSupportQuery function.
 * - ResolveSupportQueryOutput - The return type for the resolveSupportQuery function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ResolveSupportQueryInputSchema = z.object({
  query: z.string().describe('The user query.'),
});
export type ResolveSupportQueryInput = z.infer<typeof ResolveSupportQueryInputSchema>;

const ResolveSupportQueryOutputSchema = z.object({
  response: z.string().describe('The AI response to the user query.'),
});
export type ResolveSupportQueryOutput = z.infer<typeof ResolveSupportQueryOutputSchema>;

export async function resolveSupportQuery(input: ResolveSupportQueryInput): Promise<ResolveSupportQueryOutput> {
  return resolveSupportQueryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'resolveSupportQueryPrompt',
  input: {schema: ResolveSupportQueryInputSchema},
  output: {schema: ResolveSupportQueryOutputSchema},
  prompt: `You are a customer service chatbot for SonicChat. Respond to the following user query with helpful and informative information:\n\nQuery: {{{query}}}`,
});

const resolveSupportQueryFlow = ai.defineFlow(
  {
    name: 'resolveSupportQueryFlow',
    inputSchema: ResolveSupportQueryInputSchema,
    outputSchema: ResolveSupportQueryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
