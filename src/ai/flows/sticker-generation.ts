'use server';
/**
 * @fileOverview Generates a custom sticker based on a text prompt.
 *
 * - generateSticker - A function that handles the sticker generation process.
 * - GenerateStickerInput - The input type for the generateSticker function.
 * - GenerateStickerOutput - The return type for the generateSticker function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateStickerInputSchema = z.object({
  prompt: z.string().describe('The text prompt describing the desired sticker.'),
});
export type GenerateStickerInput = z.infer<
  typeof GenerateStickerInputSchema
>;

const GenerateStickerOutputSchema = z.object({
  stickerDataUri: z
    .string()
    .describe(
      "The generated sticker as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type GenerateStickerOutput = z.infer<
  typeof GenerateStickerOutputSchema
>;

export async function generateSticker(
  input: GenerateStickerInput
): Promise<GenerateStickerOutput> {
  return generateStickerFlow(input);
}

const generateStickerFlow = ai.defineFlow(
  {
    name: 'generateStickerFlow',
    inputSchema: GenerateStickerInputSchema,
    outputSchema: GenerateStickerOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
        model: 'googleai/imagen-4.0-fast-generate-001',
        prompt: `A cute, expressive, high-resolution sticker with a transparent background. The sticker should depict: ${input.prompt}. It should be simple, iconic, and suitable for a chat application. Do not include any text in the image.`,
        config: {
            aspectRatio: '1:1',
        }
    });
    return { stickerDataUri: media.url! };
  }
);
