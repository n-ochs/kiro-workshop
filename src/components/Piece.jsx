import React from 'react';

/**
 * Piece component - Displays chess pieces with Unicode symbols
 * 
 * @param {Object} props
 * @param {string} props.type - Piece type: 'pawn', 'rook', 'knight', 'bishop', 'queen', 'king'
 * @param {string} props.color - Piece color: 'white' or 'black'
 * @param {boolean} props.isCapturing - Whether the piece is being captured (for animations)
 */
const Piece = ({ type, color, isCapturing = false }) => {
  // Map piece types to Unicode chess symbols
  const pieceSymbols = {
    white: {
      king: '♔',
      queen: '♕',
      rook: '♖',
      bishop: '♗',
      knight: '♘',
      pawn: '♙'
    },
    black: {
      king: '♚',
      queen: '♛',
      rook: '♜',
      bishop: '♝',
      knight: '♞',
      pawn: '♟'
    }
  };

  // Get the appropriate symbol
  const symbol = pieceSymbols[color]?.[type] || '?';

  return (
    <div 
      className={`
        text-3xl sm:text-4xl md:text-5xl lg:text-5xl
        select-none 
        pointer-events-none
        flex 
        items-center 
        justify-center
        ${color === 'white' ? 'text-gray-100 drop-shadow-lg' : 'text-gray-900 drop-shadow-md'}
        ${isCapturing ? 'opacity-50' : 'opacity-100'}
        transition-all
        duration-300
      `}
    >
      {symbol}
    </div>
  );
};

export default Piece;
