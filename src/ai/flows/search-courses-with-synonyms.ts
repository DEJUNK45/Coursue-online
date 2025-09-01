'use server';
/**
 * @fileOverview This file contains a Genkit flow for searching courses with synonym expansion.
 *
 * The flow takes a search query as input and uses an LLM to generate synonyms for the query.
 * It then returns the original query along with the generated synonyms.
 *
 * @param {string} query - The original search query.
 * @returns {Promise<{ originalQuery: string; synonyms: string[]; }>} - An object containing the original query and an array of synonyms.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SearchCoursesWithSynonymsInputSchema = z.string().describe('The search query to find courses.');
export type SearchCoursesWithSynonymsInput = z.infer<typeof SearchCoursesWithSynonymsInputSchema>;

const SearchCoursesWithSynonymsOutputSchema = z.object({
  originalQuery: z.string().describe('The original search query.'),
  synonyms: z.array(z.string()).describe('An array of synonyms for the search query.'),
});
export type SearchCoursesWithSynonymsOutput = z.infer<typeof SearchCoursesWithSynonymsOutputSchema>;

export async function searchCoursesWithSynonyms(query: string): Promise<SearchCoursesWithSynonymsOutput> {
  return searchCoursesWithSynonymsFlow(query);
}

const synonymPrompt = ai.definePrompt({
  name: 'synonymPrompt',
  input: {schema: SearchCoursesWithSynonymsInputSchema},
  output: {schema: z.array(z.string())},
  prompt: `You are a helpful assistant that provides synonyms for a given search query.

  Given the following search query:
  {{query}}

  Generate a list of synonyms that can be used to broaden the search results. Return as a JSON array of strings.
  Do not include the original query in the list of synonyms.
  Do not include any explanation text or surrounding text. Only include the JSON array of strings.
  `,
});

const searchCoursesWithSynonymsFlow = ai.defineFlow(
  {
    name: 'searchCoursesWithSynonymsFlow',
    inputSchema: SearchCoursesWithSynonymsInputSchema,
    outputSchema: SearchCoursesWithSynonymsOutputSchema,
  },
  async query => {
    const {output} = await synonymPrompt({query});

    return {
      originalQuery: query,
      synonyms: output!,
    };
  }
);
