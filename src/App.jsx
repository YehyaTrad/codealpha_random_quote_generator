import React, { useCallback, useState } from 'react';

// Small quotes array
const QUOTES = [
  { text: "The only limit to our realization of tomorrow is our doubts of today.", author: "Franklin D. Roosevelt" },
  { text: "In the middle of difficulty lies opportunity.", author: "Albert Einstein" },
  { text: "Life is what happens when you're busy making other plans.", author: "John Lennon" },
  { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" },
  { text: "Success is not final, failure is not fatal: It is the courage to continue that counts.", author: "Winston Churchill" },
  { text: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky" },
  { text: "The best way to predict the future is to invent it.", author: "Alan Kay" },
  {text:"Hi whom I'm  ",author:"Yehya Trad"},
];

function getRandomIndex(excludeIndex, max) {
  if (max <= 1) return 0;
  let idx = Math.floor(Math.random() * max);
  if (typeof excludeIndex === 'number') {
    let attempts = 0;
    while (idx === excludeIndex && attempts < 10) {
      idx = Math.floor(Math.random() * max);
      attempts++;
    }
  }
  return idx;
}

export default function App() {
  const [index, setIndex] = useState(() => getRandomIndex(undefined, QUOTES.length));
  const quote = QUOTES[index] || QUOTES[0];

  const handleNewQuote = useCallback(() => {
    setIndex(prev => getRandomIndex(prev, QUOTES.length));
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <main className="w-full max-w-xl">
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
          <blockquote className="text-center">
            <p className="text-xl md:text-2xl font-semibold leading-relaxed text-slate-900">“{quote.text}”</p>
            <footer className="mt-6 text-sm text-slate-500">— {quote.author}</footer>
          </blockquote>

          <div className="mt-8 flex justify-center">
            <button
              onClick={handleNewQuote}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-400"
              aria-label="New Quote"
            >
              New Quote
            </button>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">Tip: replace the local quotes array with an API when ready.</p>
      </main>
    </div>
  );
}
