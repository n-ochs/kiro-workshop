import React from 'react';

/**
 * GameInfo component displays game status and controls
 * Requirements: 5.3 (turn display), 6.1 (new game button)
 */
const GameInfo = ({ currentPlayer, onNewGame }) => {
  return (
    <div className="flex flex-col items-center gap-4 p-4 sm:p-5 md:p-6 bg-white rounded-xl shadow-lg border border-gray-200 min-w-[280px] sm:min-w-[320px] transition-all duration-300 hover:shadow-xl">
      {/* Current player indicator */}
      <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3">
        <span className="text-base sm:text-lg font-semibold text-gray-700">Current Turn:</span>
        <span className={`text-xl sm:text-2xl font-bold transition-colors duration-300 ${
          currentPlayer === 'white' ? 'text-gray-800' : 'text-gray-900'
        }`}>
          {currentPlayer === 'white' ? '♔ White' : '♚ Black'}
        </span>
      </div>

      {/* New Game button */}
      <button
        onClick={onNewGame}
        className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold rounded-lg shadow-md transition-all duration-200 active:scale-95 transform hover:shadow-lg"
      >
        New Game
      </button>

      {/* Game status message area */}
      <div className="text-xs sm:text-sm text-gray-600 text-center max-w-[260px] leading-relaxed">
        Click a piece to select it, then click a destination to move
      </div>
    </div>
  );
};

export default GameInfo;
