import React from 'react';

interface WordListProps {
    title: string;
    words: string[];
    foundWords: Set<string>;
}

const WordList: React.FC<WordListProps> = ({ title, words, foundWords }) => {
    return (
        <div className="bg-white dark:bg-green-800 p-4 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-sky-600 dark:text-sky-400 mb-3">
                {title}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2">
                {words.map((word) => (
                    <div
                        key={word}
                        className={`p-2 text-center rounded-md font-mono text-sm tracking-widest transition-all duration-300 ease-in-out ${
                            foundWords.has(word)
                                ? 'bg-emerald-100 dark:bg-emerald-900 text-slate-400 dark:text-slate-500 line-through'
                                : 'bg-green-200 dark:bg-green-700 text-green-800 dark:text-green-200'
                        }`}
                        aria-label={foundWords.has(word) ? `${word}, found` : word}
                    >
                        {word}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default WordList;