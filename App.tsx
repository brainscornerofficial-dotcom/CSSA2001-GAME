import React, { useState, useEffect, useCallback, useMemo } from 'react';
// Fix: Corrected import path to be more explicit.
import WordSearchGrid from './components/CrosswordGrid';
// Fix: Corrected import path to be more explicit.
import WordList from './components/CluePanel';
import { puzzleData } from './data/puzzle';
import type { Position } from './types';
import { playFoundSound, playNotFoundSound, playCompleteSound } from './utils/audio';

const App: React.FC = () => {
    const [isSelecting, setIsSelecting] = useState(false);
    const [selection, setSelection] = useState<Position[]>([]);
    const [foundWords, setFoundWords] = useState<Set<string>>(new Set());
    const [foundCells, setFoundCells] = useState<Set<string>>(new Set());
    const [lastFoundWordCells, setLastFoundWordCells] = useState<Position[]>([]);
    const [elapsedTime, setElapsedTime] = useState(0);
    const [isGameActive, setIsGameActive] = useState(true);

    const wordSet = useMemo(() => new Set(puzzleData.words), []);
    const allWordsFound = useMemo(() => foundWords.size === puzzleData.words.length, [foundWords]);
    
    const formatTime = (seconds: number) => {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
    };

    const resetGame = useCallback(() => {
        setIsSelecting(false);
        setSelection([]);
        setFoundWords(new Set());
        setFoundCells(new Set());
        setElapsedTime(0);
        setIsGameActive(true);
    }, []);

    useEffect(() => {
        let timerInterval: number | undefined;
        if (isGameActive) {
            timerInterval = window.setInterval(() => {
                setElapsedTime(prevTime => prevTime + 1);
            }, 1000);
        }
        return () => {
            if (timerInterval) {
                clearInterval(timerInterval);
            }
        };
    }, [isGameActive]);

    useEffect(() => {
        if (allWordsFound) {
            setIsGameActive(false); // Stop the timer
            playCompleteSound();
            setTimeout(() => alert(`Congratulations! You found all the words in ${formatTime(elapsedTime)}!`), 100);
        }
    }, [allWordsFound, elapsedTime]);

    const handleMouseDown = (row: number, col: number) => {
        if (!isGameActive) return;
        setIsSelecting(true);
        setSelection([{ row, col }]);
    };

    const handleMouseEnter = (row: number, col: number) => {
        if (!isSelecting || selection.length === 0 || !isGameActive) return;

        const start = selection[0];
        const end = { row, col };

        const newSelection: Position[] = [];
        const dx = Math.sign(end.col - start.col);
        const dy = Math.sign(end.row - start.row);

        if (start.row === end.row || start.col === end.col || Math.abs(end.row - start.row) === Math.abs(end.col - start.col)) {
            let curr = { ...start };
            while (true) {
                newSelection.push({ ...curr });
                if (curr.row === end.row && curr.col === end.col) break;
                curr.row += dy;
                curr.col += dx;
            }
            setSelection(newSelection);
        }
    };

    const handleMouseUp = () => {
        if (!isSelecting || selection.length === 0 || !isGameActive) {
            setIsSelecting(false);
            return;
        }

        const selectedWord = selection.map(pos => puzzleData.grid[pos.row][pos.col]).join('');
        const selectedWordReversed = selectedWord.split('').reverse().join('');

        if ((wordSet.has(selectedWord) || wordSet.has(selectedWordReversed)) && !foundWords.has(selectedWord) && !foundWords.has(selectedWordReversed)) {
            const wordToAdd = wordSet.has(selectedWord) ? selectedWord : selectedWordReversed;
            
            setFoundWords(prev => new Set(prev).add(wordToAdd));
            setFoundCells(prev => {
                const newFoundCells = new Set(prev);
                selection.forEach(pos => newFoundCells.add(`${pos.row},${pos.col}`));
                return newFoundCells;
            });
            
            playFoundSound();
            setLastFoundWordCells(selection);
            setTimeout(() => {
                setLastFoundWordCells([]);
            }, 1000);
        } else {
            if (selection.length > 1) {
                playNotFoundSound();
            }
        }

        setIsSelecting(false);
        setSelection([]);
    };
    
    return (
        <div className="min-h-screen bg-green-100 dark:bg-green-900 text-green-900 dark:text-green-100 p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto">
                <header className="text-center mb-6">
                    <h1 className="text-4xl sm:text-5xl font-bold text-sky-600 dark:text-sky-400">CSSA2001 Game</h1>
                    <p className="text-green-600 dark:text-green-300 mt-2">A Web Dev Word Search</p>
                </header>

                <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-6">
                    <div className="bg-white dark:bg-green-800 py-2 px-6 rounded-full shadow-md w-full sm:w-auto">
                        <p className="text-center text-lg font-bold text-sky-600 dark:text-sky-400">
                            <span className="font-mono text-2xl">{foundWords.size}</span>
                            <span className="text-green-500 dark:text-green-400 text-lg mx-2">/</span>
                            <span className="font-mono text-2xl">{puzzleData.words.length}</span>
                            <span className="ml-3 text-green-700 dark:text-green-300">Words Found</span>
                        </p>
                    </div>
                     <div className="bg-white dark:bg-green-800 py-2 px-6 rounded-full shadow-md w-full sm:w-auto">
                         <p className="text-center text-lg font-bold text-sky-600 dark:text-sky-400 flex items-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 text-green-500 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span className="font-mono text-2xl" aria-label={`Time elapsed: ${formatTime(elapsedTime)}`}>{formatTime(elapsedTime)}</span>
                        </p>
                    </div>
                </div>

                <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                         <WordSearchGrid
                            grid={puzzleData.grid}
                            selection={selection}
                            foundCells={foundCells}
                            lastFoundWordCells={lastFoundWordCells}
                            isGameComplete={allWordsFound}
                            onMouseDown={handleMouseDown}
                            onMouseEnter={handleMouseEnter}
                            onMouseUp={handleMouseUp}
                        />
                    </div>

                    <div className="flex flex-col space-y-6">
                        <WordList
                            title="Words to Find"
                            words={puzzleData.words}
                            foundWords={foundWords}
                        />
                    </div>
                </main>

                <footer className="mt-8 flex justify-center items-center space-x-4">
                    <button onClick={resetGame} className="px-6 py-2 bg-rose-600 text-white font-semibold rounded-lg shadow-md hover:bg-rose-700 focus:outline-none focus:ring-2 focus:ring-rose-400 focus:ring-opacity-75 transition-colors">Reset Game</button>
                </footer>
            </div>
        </div>
    );
};

export default App;