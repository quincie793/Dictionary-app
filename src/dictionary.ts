import axios from 'axios';
import type { WordEntry } from './types.ts';

export const fetchWordDefinition = async (word: string): Promise<WordEntry[]> => {
  if (!word) return [];
  const response = await axios.get<WordEntry[]>(
    `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
  );
  return response.data;
};
