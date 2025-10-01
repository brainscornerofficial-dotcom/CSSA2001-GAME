import React from 'react';
import type { Position } from '../types';
import Sparkle from './Sparkle';

interface WordSearchGridProps {
    grid: string[][];
    selection: Position[];
    foundCells: Set<string>;
    lastFoundWordCells: Position[];
    isGameComplete: boolean;
    onMouseDown: (row: number, col: number) => void;
    onMouseEnter: (row: number, col: number) => void;
    onMouseUp: () => void;
}

const WordSearchGrid: React.FC<WordSearchGridProps> = ({
    grid,
    selection,
    foundCells,
    lastFoundWordCells,
    isGameComplete,
    onMouseDown,
    onMouseEnter,
    onMouseUp,
}) => {
    const isSelected = (row: number, col: number) =>
        selection.some(p => p.row === row && p.col === col);
    
    const isFound = (row: number, col: number) =>
        foundCells.has(`${row},${col}`);
        
    const isLastFound = (row: number, col: number) =>
        lastFoundWordCells.some(p => p.row === row && p.col === col);

    return (
        <div 
            className="relative bg-white dark:bg-green-800 p-4 rounded-lg shadow-lg aspect-square"
            onMouseUp={onMouseUp}
            onMouseLeave={onMouseUp}
        >
            <div className={`grid gap-1 select-none transition-opacity duration-1000 ${isGameComplete ? 'opacity-50' : ''}`} style={{ gridTemplateColumns: `repeat(${grid[0]?.length || 20}, minmax(0, 1fr))` }}>
                {grid.map((row, rowIndex) =>
                    row.map((cell, colIndex) => {
                        const cellIsSelected = isSelected(rowIndex, colIndex);
                        const cellIsFound = isFound(rowIndex, colIndex);
                        const cellIsLastFound = isLastFound(rowIndex, colIndex);
                        
                        let cellClasses = 'relative flex items-center justify-center aspect-square text-sm sm:text-base font-bold uppercase rounded-md transition-all duration-150 ease-in-out cursor-pointer ';

                        if (cellIsFound) {
                            cellClasses += cellIsLastFound 
                                ? 'bg-amber-300 dark:bg-amber-600 text-slate-900 dark:text-slate-100'
                                : 'bg-sky-200 dark:bg-sky-800 text-sky-800 dark:text-sky-200';
                        } else if (cellIsSelected) {
                            cellClasses += 'bg-sky-400 dark:bg-sky-500 text-white scale-110';
                        } else {
                            cellClasses += 'bg-green-200 dark:bg-green-700 text-green-800 dark:text-green-100 hover:bg-green-300 dark:hover:bg-green-600';
                        }

                        const selectionIndex = selection.findIndex(p => p.row === rowIndex && p.col === colIndex);
                        const style = cellIsSelected ? { transitionDelay: `${selectionIndex * 25}ms` } : {};


                        return (
                            <div
                                key={`${rowIndex}-${colIndex}`}
                                className={cellClasses}
                                style={style}
                                onMouseDown={() => onMouseDown(rowIndex, colIndex)}
                                onMouseEnter={() => onMouseEnter(rowIndex, colIndex)}
                            >
                                {cell}
                                {cellIsLastFound && [...Array(7)].map((_, i) => (
                                    <Sparkle
                                        key={i}
                                        style={{
                                            top: `${Math.random() * 80 + 10}%`,
                                            left: `${Math.random() * 80 + 10}%`,
                                            width: `${Math.random() * 12 + 8}px`,
                                            height: `${Math.random() * 12 + 8}px`,
                                            animationDelay: `${Math.random() * 0.3}s`,
                                            animationDuration: `${0.6 + Math.random() * 0.4}s`,
                                        }}
                                    />
                                ))}
                            </div>
                        );
                    })
                )}
            </div>
            {isGameComplete && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity-50 rounded-lg">
                    <p className="text-3xl sm:text-5xl font-extrabold text-white text-center drop-shadow-lg">
                        You did it!
                    </p>
                    <p className="mt-2 text-lg text-slate-200">Congratulations!</p>
                    {[...Array(50)].map((_, i) => (
                        <Sparkle
                            key={i}
                            style={{
                                top: `${Math.random() * 100}%`,
                                left: `${Math.random() * 100}%`,
                                animationDelay: `${Math.random() * 2}s`,
                                animationDuration: `${1 + Math.random() * 2}s`,
                            }}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default WordSearchGrid;