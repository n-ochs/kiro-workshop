# Battle Chess Design Document

## Overview

This design document outlines a simplified web-based Battle Chess game suitable for a 45-minute live coding demonstration. The application will be built using React.js for component architecture and state management, with Tailwind CSS for rapid styling. The architecture prioritizes simplicity and demonstrability while maintaining the core Battle Chess experience of animated captures.

The system consists of three main layers:
1. **Game Logic Layer**: Manages board state, piece positions, move validation, and turn management
2. **Component Layer**: React components for board, pieces, and UI elements
3. **Interaction Layer**: Event handlers for user clicks and game actions

## Architecture

### Technology Stack
- **React.js**: Component-based UI and state management
- **Tailwind CSS**: Utility-first styling for rapid development
- **Vite**: Fast development server and build tool
- **Vitest**: Testing framework (built into Vite)
- **fast-check**: Property-based testing library

### Component Structure

```
Battle Chess System
├── App Component (Root)
│   ├── Game state management (useState)
│   └── Game logic orchestration
├── Board Component
│   ├── Renders 8x8 grid
│   └── Handles square clicks
├── Square Component
│   ├── Individual square rendering
│   ├── Piece display
│   ├── Selection highlighting
│   └── Click handlers
├── Piece Component
│   ├── Piece visual representation
│   └── Battle animations
├── GameInfo Component
│   ├── Current player display
│   ├── New game button
│   └── Game status
└── Game Logic (utilities)
    ├── Move validation functions
    ├── Board initialization
    └── Battle effect helpers
```

## Components and Interfaces

### 1. App Component (Root)

**Responsibility**: Manages global game state and orchestrates game flow

**State Structure**:
```javascript
const [board, setBoard] = useState(initialBoard);  // 8x8 array
const [selectedSquare, setSelectedSquare] = useState(null);  // {row, col} | null
const [currentPlayer, setCurrentPlayer] = useState('white');
const [isAnimating, setIsAnimating] = useState(false);
```

**Key Functions**:
- `initializeBoard()`: Returns initial board configuration
- `handleSquareClick(row, col)`: Processes square clicks
- `makeMove(fromRow, fromCol, toRow, toCol)`: Executes moves
- `resetGame()`: Resets to initial state

### 2. Piece Representation

**Data Structure**:
```javascript
{
  type: 'pawn' | 'rook' | 'knight' | 'bishop' | 'queen' | 'king',
  color: 'white' | 'black',
  hasMoved: boolean  // For pawn two-square move logic
}
```

### 3. Move Validator

**Responsibility**: Determines if a proposed move is legal

**Key Methods**:
- `isValidMove(piece, fromRow, fromCol, toRow, toCol, board)`: Returns boolean
- `getPawnMoves(piece, row, col, board)`: Returns array of valid squares
- `getRookMoves(piece, row, col, board)`: Returns array of valid squares
- `getKnightMoves(piece, row, col, board)`: Returns array of valid squares
- `getBishopMoves(piece, row, col, board)`: Returns array of valid squares
- `getQueenMoves(piece, row, col, board)`: Returns array of valid squares
- `getKingMoves(piece, row, col, board)`: Returns array of valid squares

**Movement Rules** (simplified for demo):
- **Pawn**: One square forward, diagonal for captures (two squares from start position)
- **Rook**: Any number of squares horizontally or vertically (no obstruction checking for demo)
- **Knight**: L-shape (2+1 squares)
- **Bishop**: Any number of squares diagonally (no obstruction checking for demo)
- **Queen**: Combination of rook and bishop
- **King**: One square in any direction

### 2. Board Component

**Responsibility**: Renders the chess board grid

**Props**:
```javascript
{
  board: Array<Array<Piece | null>>,
  selectedSquare: {row, col} | null,
  onSquareClick: (row, col) => void,
  isAnimating: boolean
}
```

**Rendering**: Maps over 8x8 grid to create Square components

### 3. Square Component

**Responsibility**: Renders individual board squares with pieces

**Props**:
```javascript
{
  row: number,
  col: number,
  piece: Piece | null,
  isSelected: boolean,
  onClick: () => void
}
```

**Styling with Tailwind**:
- Light squares: `bg-amber-100`
- Dark squares: `bg-amber-700`
- Selected: `ring-4 ring-yellow-400`
- Hover: `hover:opacity-80`

### 4. Piece Component

**Responsibility**: Displays chess pieces with Unicode symbols

**Props**:
```javascript
{
  type: 'pawn' | 'rook' | 'knight' | 'bishop' | 'queen' | 'king',
  color: 'white' | 'black',
  isCapturing: boolean
}
```

**Unicode Symbols**:
- White: ♔ ♕ ♖ ♗ ♘ ♙
- Black: ♚ ♛ ♜ ♝ ♞ ♟

### 5. GameInfo Component

**Responsibility**: Displays game status and controls

**Props**:
```javascript
{
  currentPlayer: 'white' | 'black',
  onNewGame: () => void
}
```

**Elements**:
- Current player indicator
- New game button
- Optional: captured pieces display

### 6. Battle Effect System

**Responsibility**: Provides visual feedback for captures

**Implementation with CSS Animations**:
- Use Tailwind's animation utilities and custom CSS
- Flash effect: Rapid background color changes
- Shake effect: CSS transform animation
- Fade out: Opacity transition
- Duration: 500-800ms total

**CSS Classes**:
```css
@keyframes battle-flash {
  0%, 100% { background-color: normal; }
  50% { background-color: red; }
}

@keyframes battle-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-4px); }
  75% { transform: translateX(4px); }
}
```

**React Implementation**:
- Add `isBattling` state to trigger animations
- Use CSS classes conditionally
- Use `setTimeout` to sequence animation phases
- Return Promise for async handling

### 7. Game Logic Utilities

**Responsibility**: Pure functions for game rules and validation

**Key Functions**:
- `initializeBoard()`: Returns starting board configuration
- `isValidMove(piece, fromRow, fromCol, toRow, toCol, board)`: Validates moves
- `getValidMoves(piece, row, col, board)`: Returns array of valid destinations
- `isCapture(board, toRow, toCol, currentPlayer)`: Checks if move captures

**Click Flow in App Component**:
1. User clicks Square component
2. `handleSquareClick(row, col)` is called
3. If no piece selected: select piece at clicked square (if valid)
4. If piece selected: attempt move to clicked square
5. If move valid: execute move (with battle effect if capture)
6. Switch player and deselect

## Data Models

### Board Representation

The board is represented as an 8x8 two-dimensional array where:
- Index [0][0] represents square a8 (top-left, black rook)
- Index [7][7] represents square h1 (bottom-right, white rook)
- `null` represents an empty square
- Each occupied square contains a Piece object

### Initial Board Setup

```
Row 0: [bR, bN, bB, bQ, bK, bB, bN, bR]  // Black back rank
Row 1: [bP, bP, bP, bP, bP, bP, bP, bP]  // Black pawns
Row 2-5: Empty squares (null)
Row 6: [wP, wP, wP, wP, wP, wP, wP, wP]  // White pawns
Row 7: [wR, wN, wB, wQ, wK, wB, wN, wR]  // White back rank
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*


### Property Reflection

After analyzing all acceptance criteria, I identified one consolidation opportunity:
- Properties 4.1 and 4.2 (battle effect display and piece removal) can be combined into a single comprehensive property about the complete capture sequence, as they represent sequential steps of the same operation.

All other properties provide unique validation value and should remain separate.

### Properties

**Property 1: Board initialization creates correct structure**
*For the* initial board state, the board should be an 8x8 grid with alternating light and dark squares
**Validates: Requirements 1.1**

**Property 2: Initial piece placement is correct**
*For the* initial board state, all 32 pieces should be placed in their standard chess starting positions (8 pawns per side, 2 rooks, 2 knights, 2 bishops, 1 queen, 1 king per side)
**Validates: Requirements 1.2**

**Property 3: Piece rendering distinguishes colors**
*For any* piece type, the visual representation for white should be distinct from the visual representation for black
**Validates: Requirements 1.3**

**Property 4: Clicking a piece selects it**
*For any* piece on the board, clicking on its square should mark it as selected in the game state
**Validates: Requirements 2.1**

**Property 5: Move attempt is triggered for selected piece**
*For any* selected piece and any destination square, clicking the destination should trigger a move attempt
**Validates: Requirements 2.2**

**Property 6: Completed moves clear selection**
*For any* valid move that completes successfully, the selection state should be cleared (no piece selected)
**Validates: Requirements 2.3**

**Property 7: Pawn movement validation**
*For any* pawn on the board, valid moves should include only: one square forward (if empty), two squares forward from starting position (if both squares empty), and diagonal captures (if enemy piece present)
**Validates: Requirements 3.1**

**Property 8: Rook movement validation**
*For any* rook on the board, valid moves should include all horizontal and vertical squares
**Validates: Requirements 3.2**

**Property 9: Knight movement validation**
*For any* knight on the board, valid moves should include all L-shaped positions (2 squares in one direction, 1 square perpendicular)
**Validates: Requirements 3.3**

**Property 10: Bishop movement validation**
*For any* bishop on the board, valid moves should include all diagonal squares
**Validates: Requirements 3.4**

**Property 11: Queen movement validation**
*For any* queen on the board, valid moves should include all horizontal, vertical, and diagonal squares
**Validates: Requirements 3.5**

**Property 12: King movement validation**
*For any* king on the board, valid moves should include all adjacent squares (8 surrounding squares)
**Validates: Requirements 3.6**

**Property 13: Capture sequence with battle effect**
*For any* capture move, the system should display a battle effect and then remove the captured piece from the board
**Validates: Requirements 4.1, 4.2**

**Property 14: Battle effect prevents moves**
*For any* game state where a battle effect is playing, attempting to make a new move should be prevented until the effect completes
**Validates: Requirements 4.3**

**Property 15: Turn alternation after moves**
*For any* valid move that completes, the active player should switch to the opposite color
**Validates: Requirements 5.1**

**Property 16: Move authorization by turn**
*For any* game state, only pieces belonging to the current active player should be movable
**Validates: Requirements 5.2**

**Property 17: Turn display updates**
*For any* player change, the displayed current player should match the active player in the game state
**Validates: Requirements 5.3**

**Property 18: Game reset restores initial state**
*For any* game state, requesting a new game should reset the board to the standard starting position with all 32 pieces
**Validates: Requirements 6.1**

**Property 19: Reset sets white as active player**
*For any* game state, after resetting the game, white should be the active player
**Validates: Requirements 6.2**

## Error Handling

### Invalid Move Attempts
- When a player attempts an invalid move, the system should:
  - Keep the piece selected
  - Not modify the board state
  - Optionally provide visual feedback (e.g., red flash on invalid square)

### Click Outside Board
- Clicks outside the canvas boundaries should be ignored
- No state changes should occur

### Animation Interruption
- If a battle effect is playing, all move attempts should be queued or rejected
- The `isAnimating` flag prevents race conditions

### Missing Piece Data
- If a square is clicked that contains `null`, treat as empty square
- If attempting to move to an occupied square with friendly piece, treat as invalid move

## Testing Strategy

### Unit Testing Framework
We will use **Vitest** as our testing framework for its speed and modern JavaScript support.

### Unit Tests
Unit tests will cover:
- Initial board setup verification (specific example)
- Individual piece movement rules with specific board configurations
- Turn switching logic with example sequences
- Battle effect triggering for specific capture scenarios
- Game reset functionality

Example unit tests:
- "Board initializes with 32 pieces in correct positions"
- "White pawn at e2 can move to e3 or e4"
- "Knight at b1 can move to a3 and c3"
- "Capturing a piece triggers battle effect"
- "Reset returns board to initial state"

### Property-Based Testing Framework
We will use **fast-check** for property-based testing in JavaScript.

**Configuration**:
- Each property test should run a minimum of 100 iterations
- Each test must be tagged with a comment referencing the design document property
- Tag format: `// Feature: battle-chess, Property {number}: {property_text}`

**Property Tests**:
Each correctness property listed above will be implemented as a single property-based test. The tests will:

1. Generate random game states (board configurations, piece positions)
2. Generate random inputs (clicks, moves, piece selections)
3. Verify that the property holds across all generated inputs

Example property test structure:
```javascript
// Feature: battle-chess, Property 7: Pawn movement validation
test('pawn moves are validated correctly', () => {
  fc.assert(
    fc.property(
      generateRandomPawnPosition(),
      generateRandomDestination(),
      (pawnPos, dest) => {
        // Verify pawn movement rules hold
      }
    ),
    { numRuns: 100 }
  );
});
```

**Test Generators**:
- `generateRandomBoardState()`: Creates valid board configurations
- `generateRandomPiecePosition()`: Creates random piece placements
- `generateRandomMove()`: Creates random move attempts
- `generateRandomPiece()`: Creates pieces of random types and colors

### Integration Testing
- Full game flow: start → select piece → move → capture → reset
- Multiple move sequences to verify state consistency
- Battle effect completion and state updates

### Testing Approach
We will follow implementation-first development:
1. Implement the feature or component
2. Write unit tests for specific examples
3. Write property-based tests for universal properties
4. Fix any bugs discovered by tests
5. Iterate until all tests pass

Both unit tests and property tests are complementary:
- Unit tests catch specific bugs and verify concrete examples
- Property tests verify general correctness across many inputs
- Together they provide comprehensive coverage

## Implementation Notes

### File Structure
```
battle-chess/
├── src/
│   ├── App.jsx              # Root component with game state
│   ├── components/
│   │   ├── Board.jsx        # Board grid component
│   │   ├── Square.jsx       # Individual square component
│   │   ├── Piece.jsx        # Piece display component
│   │   └── GameInfo.jsx     # Status and controls
│   ├── utils/
│   │   ├── gameLogic.js     # Board initialization
│   │   ├── moveValidation.js # Move validation functions
│   │   └── pieceMovement.js  # Piece-specific movement rules
│   ├── styles/
│   │   └── animations.css   # Custom battle animations
│   ├── main.jsx             # React entry point
│   └── index.css            # Tailwind imports
├── tests/
│   ├── gameLogic.test.js
│   ├── moveValidation.test.js
│   ├── movement.property.test.js
│   └── battle.property.test.js
├── index.html
├── package.json
├── vite.config.js
└── tailwind.config.js
```

### Performance Considerations
- React's virtual DOM handles efficient re-renders
- Use `React.memo` for Square components to prevent unnecessary re-renders
- CSS animations are hardware-accelerated
- Keep state updates batched during move execution

### Future Enhancements (Out of Scope for Demo)
- En passant capture
- Castling
- Pawn promotion
- Check/checkmate detection
- Move history and undo
- AI opponent
- Multiplayer over network
- More elaborate battle animations
- Sound effects
