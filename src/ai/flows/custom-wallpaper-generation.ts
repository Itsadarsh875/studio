'use server';

/**
 * @fileOverview Generates a custom chat wallpaper based on a text prompt and context.
 *
 * - generateCustomWallpaper - A function that handles the wallpaper generation process.
 * - GenerateCustomWallpaperInput - The input type for the generateCustomWallpaper function.
 * - GenerateCustomWallpaperOutput - The return type for the generateCustomWallpaper function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCustomWallpaperInputSchema = z.object({
  prompt: z.string().describe('The text prompt describing the desired wallpaper.'),
  location: z.string().optional().describe('The user\u2019s location.'),
  time: z.string().optional().describe('The current time.'),
  conversationContext: z.string().optional().describe('The context of the conversation.'),
});
export type GenerateCustomWallpaperInput = z.infer<
  typeof GenerateCustomWallpaperInputSchema
>;

const GenerateCustomWallpaperOutputSchema = z.object({
  wallpaperDataUri: z
    .string()
    .describe(
      'The generated wallpaper as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' 
    ),
});
export type GenerateCustomWallpaperOutput = z.infer<
  typeof GenerateCustomWallpaperOutputSchema
>;

export async function generateCustomWallpaper(
  input: GenerateCustomWallpaperInput
): Promise<GenerateCustomWallpaperOutput> {
  return generateCustomWallpaperFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCustomWallpaperPrompt',
  input: {schema: GenerateCustomWallpaperInputSchema},
  output: {schema: GenerateCustomWallpaperOutputSchema},
  prompt: `You are an AI that generates custom chat wallpapers based on user prompts and context.

  The user has provided the following prompt:
  {{prompt}}

  Additional context:
  Location: {{location}}
  Time: {{time}}
  Conversation Context: {{conversationContext}}

  Generate a wallpaper that reflects the prompt and context. Return the wallpaper as a data URI.
  Ensure the wallpaper is appropriate for use in a chat application, with good contrast for text readability.
  The generated image should not contain text.

  Wallpaper: {{media mimeType=\'image/png\' url=wallpaperDataUri}}`,
});

const generateCustomWallpaperFlow = ai.defineFlow(
  {
    name: 'generateCustomWallpaperFlow',
    inputSchema: GenerateCustomWallpaperInputSchema,
    outputSchema: GenerateCustomWallpaperOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
        model: 'googleai/imagen-4.0-fast-generate-001',
        prompt: input.prompt + (input.location ? ` in ${input.location}` : '') + (input.time ? ` at ${input.time}` : '') + (input.conversationContext ? ` related to ${input.conversationContext}` : '')
    });
    return { wallpaperDataUri: media.url! };
  }
);

