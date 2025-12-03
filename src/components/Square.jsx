import React from 'react';
import Piece from './Piece';

/**
 * Square component - Renders individual chess board squares
 * 
 * @param {Object} props
 * @param {number} props.row - Row index (0-7)
 * @param {number} props.col - Column index (0-7)
 * @param {Object|null} props.piece - Piece object with type, color, hasMoved properties, or null if empty
 * @param {boolean} props.isSelected - Whether this square is currently selected
 * @param {boolean} props.isBattling - Whether this square is showing battle animation
 * @param {Function} props.onClick - Click handler function
 */
const Square = ({ row, col, piece, isSelected, isBattling, onClick }) => {
  // Determine square color based on position
  // Chess board has alternating colors: (row + col) % 2 determines light/dark
  const isLightSquare = (row + col) % 2 === 0;
  
  // Base color classes
  const baseColorClass = isLightSquare ? 'bg-amber-100' : 'bg-amber-700';
  
  // Selection highlighting
  const selectionClass = isSelected ? 'ring-4 ring-yellow-400' : '';
  
  // Hover effect
  const hoverClass = 'hover:opacity-80 transition-opacity cursor-pointer';

  // Battle animation class (Requirements 4.1, 4.2)
  const battleClass = isBattling ? 'battle-sequence' : '';

  return (
    <div
      className={`
        ${baseColorClass}
        ${selectionClass}
        ${hoverClass}
        ${battleClass}
        w-full
        h-full
        aspect-square
        flex
        items-center
        justify-center
        relative
        transition-all
        duration-200
        active:scale-95
      `}
      onClick={onClick}
    >
      {piece && (
        <Piece 
          type={piece.type} 
          color={piece.color}
          isCapturing={isBattling}
        />
      )}
    </div>
  );
};

export default Square;
