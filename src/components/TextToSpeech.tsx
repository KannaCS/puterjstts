'use client';

import { useState, useEffect } from 'react';

declare global {
  interface Window {
    puter: {
      ai: {
        txt2speech: (text: string) => Promise<void>;
      };
    };
  }
}

export default function TextToSpeech() {
  const [text, setText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isPuterReady, setIsPuterReady] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    // Check if Puter is loaded
    const checkPuter = () => {
      if (typeof window !== 'undefined' && window.puter) {
        setIsPuterReady(true);
      } else {
        setTimeout(checkPuter, 100);
      }
    };
    checkPuter();
  }, []);

  const handleSpeak = async () => {
    if (!text.trim()) {
      setError('Please enter some text to speak');
      return;
    }

    if (!isPuterReady) {
      setError('Puter is not ready yet. Please wait a moment and try again.');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      // Use Puter's AI to generate speech
      await window.puter.ai.txt2speech(text);
    } catch (err) {
      console.error('TTS Error:', err);
      setError('Failed to generate speech. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setText('');
    setError('');
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Text to Speech
        </h1>
        <p className="text-gray-600 dark:text-gray-300">
          Enter text below and click "Speak" to hear it spoken aloud using Puter AI.
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <label htmlFor="text-input" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Text to speak
          </label>
          <textarea
            id="text-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter the text you want to convert to speech..."
            className="w-full h-32 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white resize-none"
            disabled={isLoading}
          />
        </div>

        {error && (
          <div className="p-3 bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-600 text-red-700 dark:text-red-300 rounded-md">
            {error}
          </div>
        )}

        <div className="flex gap-3">
          <button
            onClick={handleSpeak}
            disabled={isLoading || !isPuterReady || !text.trim()}
            className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-medium py-2 px-4 rounded-md transition-colors duration-200 flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                Speaking...
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M9 12a3 3 0 106 0v-6a3 3 0 00-6 0v6z" />
                </svg>
                Speak
              </>
            )}
          </button>

          <button
            onClick={handleClear}
            disabled={isLoading}
            className="bg-gray-500 hover:bg-gray-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-medium py-2 px-4 rounded-md transition-colors duration-200"
          >
            Clear
          </button>
        </div>

        <div className="text-sm text-gray-500 dark:text-gray-400">
          Status: {isPuterReady ? (
            <span className="text-green-600 dark:text-green-400">✓ Puter Ready</span>
          ) : (
            <span className="text-yellow-600 dark:text-yellow-400">⏳ Loading Puter...</span>
          )}
        </div>
      </div>
    </div>
  );
}
