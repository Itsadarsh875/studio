'use server';
/**
 * @fileOverview A voice-to-text transcription AI agent for regional languages.
 *
 * - transcribeVoiceNote - A function that handles the voice note transcription process.
 * - TranscribeVoiceNoteInput - The input type for the transcribeVoiceNote function.
 * - TranscribeVoiceNoteOutput - The return type for the transcribeVoiceNote function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TranscribeVoiceNoteInputSchema = z.object({
  voiceNoteDataUri: z
    .string()
    .describe(
      "A voice note file as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  language: z
    .string()
    .describe('The language of the voice note.  Examples: Hindi, Bengali, Tamil, Telugu.'),
});
export type TranscribeVoiceNoteInput = z.infer<typeof TranscribeVoiceNoteInputSchema>;

const TranscribeVoiceNoteOutputSchema = z.object({
  transcription: z
    .string()
    .describe('The transcription of the voice note in the specified language.'),
});
export type TranscribeVoiceNoteOutput = z.infer<typeof TranscribeVoiceNoteOutputSchema>;

export async function transcribeVoiceNote(
  input: TranscribeVoiceNoteInput
): Promise<TranscribeVoiceNoteOutput> {
  return transcribeVoiceNoteFlow(input);
}

const prompt = ai.definePrompt({
  name: 'transcribeVoiceNotePrompt',
  input: {schema: TranscribeVoiceNoteInputSchema},
  output: {schema: TranscribeVoiceNoteOutputSchema},
  prompt: `You are an expert transcriptionist specializing in regional Indian languages.

You will transcribe the provided voice note into text in the specified language.

Language: {{{language}}}
Voice Note: {{media url=voiceNoteDataUri}}`,
});

const transcribeVoiceNoteFlow = ai.defineFlow(
  {
    name: 'transcribeVoiceNoteFlow',
    inputSchema: TranscribeVoiceNoteInputSchema,
    outputSchema: TranscribeVoiceNoteOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
