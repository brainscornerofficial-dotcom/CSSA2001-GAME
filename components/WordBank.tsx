import React from 'react';

interface ScrambledWord {
    number: number;
    scrambled: string;
}

interface WordBankProps {
    words: ScrambledWord[];
    foundWords: Set<number>;
}

const WordBank: React.FC<WordBankProps> = ({ words, foundWords }) => {
    return (
        <div className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-sky-600 dark:text-sky-400 mb-3">
                Scrambled Words
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2">
                {words.map(({ number, scrambled }) => (
                    <div
                        key={number}
                        className={`p-2 text-center rounded-md font-mono text-sm tracking-widest transition-all duration-300 ease-in-out ${
                            foundWords.has(number)
                                ? 'bg-emerald-100 dark:bg-emerald-900 text-slate-400 dark:text-slate-500 line-through'
                                : 'bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200'
                        }`}
                        aria-label={foundWords.has(number) ? `${scrambled}, found` : scrambled}
                    >
                        {scrambled}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default WordBank;
