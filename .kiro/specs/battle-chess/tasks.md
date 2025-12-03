# Implementation Plan

- [x] 1. Set up React project with Vite and Tailwind CSS
  - Initialize Vite project with React template
  - Install and configure Tailwind CSS
  - Install Vitest and fast-check for testing
  - Set up basic project structure (src/components, src/utils, src/styles folders)
  - Create index.html and main.jsx entry point
  - Add Tailwind directives to index.css
  - _Requirements: 1.1_

- [x] 2. Implement game logic utilities
  - Create utils/gameLogic.js with board initialization
  - Implement initializeBoard() function to return starting board configuration
  - Define piece data structure with type, color, and hasMoved properties
  - Create helper functions for getting and setting pieces
  - _Requirements: 1.2, 6.1_

- [ ]* 2.1 Write property test for board initialization
  - **Property 1: Board initialization creates correct structure**
  - **Validates: Requirements 1.1**

- [ ]* 2.2 Write property test for initial piece placement
  - **Property 2: Initial piece placement is correct**
  - **Validates: Requirements 1.2**

- [x] 3. Implement piece movement validation
  - Create utils/moveValidation.js with validation functions
  - Implement isValidMove() dispatcher function
  - Create utils/pieceMovement.js with piece-specific rules
  - Implement getPawnMoves() with forward movement and diagonal captures
  - Implement getRookMoves() with horizontal and vertical movement
  - Implement getKnightMoves() with L-shaped movement
  - Implement getBishopMoves() with diagonal movement
  - Implement getQueenMoves() combining rook and bishop movement
  - Implement getKingMoves() with adjacent square movement
  - Add helper functions for checking square bounds and piece ownership
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6_

- [ ]* 3.1 Write property test for pawn movement
  - **Property 7: Pawn movement validation**
  - **Validates: Requirements 3.1**

- [ ]* 3.2 Write property test for rook movement
  - **Property 8: Rook movement validation**
  - **Validates: Requirements 3.2**

- [ ]* 3.3 Write property test for knight movement
  - **Property 9: Knight movement validation**
  - **Validates: Requirements 3.3**

- [ ]* 3.4 Write property test for bishop movement
  - **Property 10: Bishop movement validation**
  - **Validates: Requirements 3.4**

- [ ]* 3.5 Write property test for queen movement
  - **Property 11: Queen movement validation**
  - **Validates: Requirements 3.5**

- [ ]* 3.6 Write property test for king movement
  - **Property 12: King movement validation**
  - **Validates: Requirements 3.6**

- [x] 4. Create Piece component
  - Create components/Piece.jsx
  - Implement piece rendering with Unicode chess symbols
  - Map piece types to Unicode characters (♔ ♕ ♖ ♗ ♘ ♙ for white, ♚ ♛ ♜ ♝ ♞ ♟ for black)
  - Style with Tailwind (text size, colors)
  - Add props for type, color, and animation state
  - _Requirements: 1.3_

- [ ]* 4.1 Write property test for piece color distinction
  - **Property 3: Piece rendering distinguishes colors**
  - **Validates: Requirements 1.3**

- [x] 5. Create Square component
  - Create components/Square.jsx
  - Implement square rendering with alternating colors using Tailwind
  - Use bg-amber-100 for light squares, bg-amber-700 for dark squares
  - Add click handler prop
  - Implement selection highlighting with ring-4 ring-yellow-400
  - Render Piece component if square is occupied
  - Add hover effects
  - _Requirements: 1.1, 2.1_

- [x] 6. Create Board component
  - Create components/Board.jsx
  - Render 8x8 grid of Square components
  - Pass board state and click handlers to squares
  - Use Tailwind grid layout (grid grid-cols-8)
  - Pass selection state to highlight selected square
  - _Requirements: 1.1, 1.2_

- [x] 7. Create GameInfo component
  - Create components/GameInfo.jsx
  - Display current player indicator
  - Add "New Game" button with Tailwind styling
  - Show game status messages
  - Style with Tailwind utilities (flex, gap, padding, etc.)
  - _Requirements: 5.3, 6.1_

- [x] 8. Implement App component with game state
  - Create App.jsx as root component
  - Set up game state with useState (board, selectedSquare, currentPlayer, isAnimating)
  - Initialize board with initializeBoard() on mount
  - Implement handleSquareClick() function for click processing
  - Implement makeMove() function for move execution
  - Implement resetGame() function
  - Render Board and GameInfo components
  - Pass state and handlers as props
  - _Requirements: 2.1, 2.2, 2.3, 5.1, 5.2, 6.1, 6.2_

- [ ]* 8.1 Write property test for piece selection
  - **Property 4: Clicking a piece selects it**
  - **Validates: Requirements 2.1**

- [ ]* 8.2 Write property test for move attempt triggering
  - **Property 5: Move attempt is triggered for selected piece**
  - **Validates: Requirements 2.2**

- [ ]* 8.3 Write property test for selection clearing
  - **Property 6: Completed moves clear selection**
  - **Validates: Requirements 2.3**

- [ ]* 8.4 Write property test for turn alternation
  - **Property 15: Turn alternation after moves**
  - **Validates: Requirements 5.1**

- [ ]* 8.5 Write property test for move authorization
  - **Property 16: Move authorization by turn**
  - **Validates: Requirements 5.2**

- [ ]* 8.6 Write property test for turn display
  - **Property 17: Turn display updates**
  - **Validates: Requirements 5.3**

- [x] 9. Implement battle effect animations
  - Create styles/animations.css with custom CSS animations
  - Define @keyframes for battle-flash (background color changes)
  - Define @keyframes for battle-shake (transform translateX)
  - Define fade-out animation (opacity transition)
  - Add animation classes to Tailwind config if needed
  - _Requirements: 4.1, 4.2_

- [x] 10. Integrate battle effects with move execution
  - Add battleSquare state to track which square is animating
  - Modify makeMove() to detect captures
  - Set isAnimating and battleSquare state when capture occurs
  - Apply animation classes to Square component conditionally
  - Use setTimeout to sequence animation phases (flash → shake → fade)
  - Remove captured piece after animation completes
  - Switch turn after animation completes
  - Clear isAnimating and battleSquare state
  - _Requirements: 4.1, 4.2, 4.3_

- [ ]* 10.1 Write property test for capture sequence
  - **Property 13: Capture sequence with battle effect**
  - **Validates: Requirements 4.1, 4.2**

- [ ]* 10.2 Write property test for animation locking
  - **Property 14: Battle effect prevents moves**
  - **Validates: Requirements 4.3**

- [x] 11. Implement game reset functionality
  - Wire up resetGame() function in App component
  - Reset board state to initializeBoard() result
  - Reset currentPlayer to 'white'
  - Clear selectedSquare state
  - Clear any animation state
  - Connect to "New Game" button in GameInfo component
  - _Requirements: 6.1, 6.2_

- [ ]* 11.1 Write property test for game reset
  - **Property 18: Game reset restores initial state**
  - **Validates: Requirements 6.1**

- [ ]* 11.2 Write property test for reset player state
  - **Property 19: Reset sets white as active player**
  - **Validates: Requirements 6.2**

- [x] 12. Polish and finalize
  - Add responsive design with Tailwind breakpoints
  - Add hover effects and transitions
  - Ensure proper spacing and layout
  - Test full game flow: select, move, capture, reset
  - Add error boundaries for React error handling
  - Verify all requirements are met
  - _Requirements: All_

- [x] 13. Final checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.
