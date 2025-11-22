import React, { useState } from 'react';
import type { ChangeEvent } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchWordDefinition } from './dictionary';
import type { WordEntry } from './types';

const App: React.FC = () => {
  const [word, setWord] = useState('');
  const [search, setSearch] = useState('');

  const { data, isLoading, error } = useQuery<WordEntry[], Error>({
    queryKey: ['definition', search],
    queryFn: () => fetchWordDefinition(search),
    enabled: !!search,
  });

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setWord(e.target.value);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-6">
      <h1 className="text-4xl font-bold mb-8">Word Finder</h1>

      <div className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Enter a word"
          value={word}
          onChange={handleInputChange}
          className="w-64 p-2 border border-gray-300 rounded"
        />
        <button
          onClick={() => setSearch(word)}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Search
        </button>
      </div>

      {isLoading && <p className="text-gray-600">Loading...</p>}
      {error && <p className="text-red-500">Word not found</p>}

      {data && data.map((entry: WordEntry, index: number) => (
        <div
          key={index}
          className="w-96 p-4 border border-gray-300 rounded bg-white shadow mb-4"
        >
          <h2 className="text-xl font-bold capitalize">{entry.word}</h2>
          <p className="text-gray-500 mb-2">{entry.phonetic}</p>
          {entry.meanings.map((meaning, i) => (
            <div key={i} className="mb-2">
              <p className="font-semibold">{meaning.partOfSpeech}</p>
              <ul className="list-disc ml-5">
                {meaning.definitions.map((def, j) => (
                  <li key={j}>{def.definition}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default App;
