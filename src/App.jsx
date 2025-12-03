import { useState } from 'react';
import Board from './components/Board';
import GameInfo from './components/GameInfo';
import { initializeBoard, getPiece, setPiece } from './utils/gameLogic';
import { isValidMove } from './utils/moveValidation';

/**
 * App component - Root component managing game state
 * Requirements: 2.1, 2.2, 2.3, 5.1, 5.2, 6.1, 6.2
 */
function App() {
  // Game state - initialize board directly
  const [board, setBoard] = useState(() => initializeBoard());
  const [selectedSquare, setSelectedSquare] = useState(null);
  const [currentPlayer, setCurrentPlayer] = useState('white');
  const [isAnimating, setIsAnimating] = useState(false);
  const [battleSquare, setBattleSquare] = useState(null); // Track which square is animating

  /**
   * Resets the game to initial state
   * Requirements: 6.1 (reset board), 6.2 (set white as active player)
   */
  const resetGame = () => {
    setBoard(initializeBoard());
    setCurrentPlayer('white');
    setSelectedSquare(null);
    setIsAnimating(false);
    setBattleSquare(null);
  };

  /**
   * Executes a move from one position to another
   * Requirements: 2.3 (clear selection), 5.1 (switch player), 4.1 (battle effect), 4.2 (remove captured piece), 4.3 (prevent moves during animation)
   * 
   * @param {number} fromRow - Starting row
   * @param {number} fromCol - Starting column
   * @param {number} toRow - Destination row
   * @param {number} toCol - Destination column
   */
  const makeMove = (fromRow, fromCol, toRow, toCol) => {
    const piece = getPiece(board, fromRow, fromCol);
    
    if (!piece) {
      return;
    }

    // Validate the move
    if (!isValidMove(piece, fromRow, fromCol, toRow, toCol, board)) {
      return;
    }

    // Check if this is a capture (Requirement 4.1)
    const targetPiece = getPiece(board, toRow, toCol);
    const isCapture = targetPiece !== null;

    // Clear selection immediately (Requirement 2.3)
    setSelectedSquare(null);

    if (isCapture) {
      // Handle capture with battle animation (Requirements 4.1, 4.2, 4.3)
      
      // Set animation state to prevent new moves (Requirement 4.3)
      setIsAnimating(true);
      setBattleSquare({ row: toRow, col: toCol });

      // Phase 1: Flash and shake animation (400ms)
      // The captured piece remains visible during this phase
      
      // Phase 2: After flash/shake, fade out and complete the move (400ms)
      setTimeout(() => {
        // Now execute the move - remove piece from source, place at destination
        let newBoard = setPiece(board, fromRow, fromCol, null);
        const movedPiece = { ...piece, hasMoved: true };
        newBoard = setPiece(newBoard, toRow, toCol, movedPiece);
        
        // Update board state (captured piece is now removed - Requirement 4.2)
        setBoard(newBoard);
        
        // Switch player (Requirement 5.1)
        setCurrentPlayer(currentPlayer === 'white' ? 'black' : 'white');
        
        // Phase 3: After fade completes, clear animation state (400ms)
        setTimeout(() => {
          setIsAnimating(false);
          setBattleSquare(null);
        }, 400);
      }, 400);
    } else {
      // Non-capture move - execute immediately
      let newBoard = setPiece(board, fromRow, fromCol, null);
      const movedPiece = { ...piece, hasMoved: true };
      newBoard = setPiece(newBoard, toRow, toCol, movedPiece);

      // Update board state
      setBoard(newBoard);

      // Switch player (Requirement 5.1)
      setCurrentPlayer(currentPlayer === 'white' ? 'black' : 'white');
    }
  };

  /**
   * Handles square click events
   * Requirements: 2.1 (select piece), 2.2 (attempt move), 5.2 (only allow current player's pieces)
   * 
   * @param {number} row - Clicked row
   * @param {number} col - Clicked column
   */
  const handleSquareClick = (row, col) => {
    // Prevent clicks during animation
    if (isAnimating) {
      return;
    }

    const clickedPiece = getPiece(board, row, col);

    // If no piece is selected
    if (selectedSquare === null) {
      // Select the clicked piece if it belongs to the current player (Requirement 5.2)
      if (clickedPiece && clickedPiece.color === currentPlayer) {
        setSelectedSquare({ row, col });
      }
    } else {
      // A piece is already selected
      const { row: fromRow, col: fromCol } = selectedSquare;

      // If clicking on another piece of the same color, switch selection
      if (clickedPiece && clickedPiece.color === currentPlayer) {
        setSelectedSquare({ row, col });
      } else {
        // Attempt to move to the clicked square (Requirement 2.2)
        makeMove(fromRow, fromCol, row, col);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-slate-200 to-slate-300 flex items-center justify-center p-4 sm:p-6 md:p-8">
      <div className="flex flex-col lg:flex-row items-center justify-center gap-6 md:gap-8 lg:gap-12 max-w-7xl w-full">
        {/* Game title and info */}
        <div className="flex flex-col items-center gap-4 md:gap-6 order-1 lg:order-1">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-2 text-center tracking-tight">
            Battle Chess
          </h1>
          <GameInfo 
            currentPlayer={currentPlayer} 
            onNewGame={resetGame}
          />
        </div>

        {/* Chess board */}
        <div className="order-2 lg:order-2">
          <Board
            board={board}
            selectedSquare={selectedSquare}
            onSquareClick={handleSquareClick}
            isAnimating={isAnimating}
            battleSquare={battleSquare}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
