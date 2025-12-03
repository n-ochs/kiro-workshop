import React from 'react';
import Square from './Square';

/**
 * Board component - Renders the 8x8 chess board grid
 * 
 * @param {Object} props
 * @param {Array<Array<Object|null>>} props.board - 8x8 array representing the board state
 * @param {Object|null} props.selectedSquare - Currently selected square {row, col} or null
 * @param {Function} props.onSquareClick - Click handler function (row, col) => void
 * @param {boolean} props.isAnimating - Whether a battle animation is currently playing
 * @param {Object|null} props.battleSquare - Square where battle animation is playing {row, col} or null
 */
const Board = ({ board, selectedSquare, onSquareClick, battleSquare }) => {
  /**
   * Checks if a square is currently selected
   * @param {number} row - Row index
   * @param {number} col - Column index
   * @returns {boolean} True if this square is selected
   */
  const isSquareSelected = (row, col) => {
    return selectedSquare !== null && 
           selectedSquare.row === row && 
           selectedSquare.col === col;
  };

  /**
   * Checks if a square is currently showing battle animation
   * @param {number} row - Row index
   * @param {number} col - Column index
   * @returns {boolean} True if this square is battling
   */
  const isSquareBattling = (row, col) => {
    return battleSquare !== null && 
           battleSquare.row === row && 
           battleSquare.col === col;
  };

  return (
    <div className="inline-block p-2 sm:p-3 md:p-4 bg-gray-800 rounded-lg shadow-2xl transition-all duration-300 hover:shadow-3xl">
      <div className="grid grid-cols-8 gap-0 w-[280px] h-[280px] sm:w-[400px] sm:h-[400px] md:w-[480px] md:h-[480px] lg:w-[512px] lg:h-[512px]">
        {board.map((row, rowIndex) => (
          row.map((piece, colIndex) => (
            <Square
              key={`${rowIndex}-${colIndex}`}
              row={rowIndex}
              col={colIndex}
              piece={piece}
              isSelected={isSquareSelected(rowIndex, colIndex)}
              isBattling={isSquareBattling(rowIndex, colIndex)}
              onClick={() => onSquareClick(rowIndex, colIndex)}
            />
          ))
        ))}
      </div>
    </div>
  );
};

export default Board;
