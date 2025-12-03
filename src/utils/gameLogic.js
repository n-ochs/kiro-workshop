/**
 * Game Logic Utilities for Battle Chess
 * Handles board initialization and piece management
 */

/**
 * Piece data structure
 * @typedef {Object} Piece
 * @property {string} type - 'pawn' | 'rook' | 'knight' | 'bishop' | 'queen' | 'king'
 * @property {string} color - 'white' | 'black'
 * @property {boolean} hasMoved - Whether the piece has moved from its starting position
 */

/**
 * Creates a new piece object
 * @param {string} type - The type of piece
 * @param {string} color - The color of the piece
 * @returns {Piece} A new piece object
 */
export function createPiece(type, color) {
  return {
    type,
    color,
    hasMoved: false
  };
}

/**
 * Initializes the chess board with pieces in starting positions
 * Returns an 8x8 array where:
 * - Index [0][0] represents square a8 (top-left, black rook)
 * - Index [7][7] represents square h1 (bottom-right, white rook)
 * - null represents an empty square
 * 
 * @returns {Array<Array<Piece|null>>} The initialized 8x8 board
 */
export function initializeBoard() {
  // Create empty 8x8 board
  const board = Array(8).fill(null).map(() => Array(8).fill(null));
  
  // Set up black pieces (rows 0-1)
  // Row 0: Black back rank
  board[0][0] = createPiece('rook', 'black');
  board[0][1] = createPiece('knight', 'black');
  board[0][2] = createPiece('bishop', 'black');
  board[0][3] = createPiece('queen', 'black');
  board[0][4] = createPiece('king', 'black');
  board[0][5] = createPiece('bishop', 'black');
  board[0][6] = createPiece('knight', 'black');
  board[0][7] = createPiece('rook', 'black');
  
  // Row 1: Black pawns
  for (let col = 0; col < 8; col++) {
    board[1][col] = createPiece('pawn', 'black');
  }
  
  // Rows 2-5: Empty squares (already null)
  
  // Row 6: White pawns
  for (let col = 0; col < 8; col++) {
    board[6][col] = createPiece('pawn', 'white');
  }
  
  // Row 7: White back rank
  board[7][0] = createPiece('rook', 'white');
  board[7][1] = createPiece('knight', 'white');
  board[7][2] = createPiece('bishop', 'white');
  board[7][3] = createPiece('queen', 'white');
  board[7][4] = createPiece('king', 'white');
  board[7][5] = createPiece('bishop', 'white');
  board[7][6] = createPiece('knight', 'white');
  board[7][7] = createPiece('rook', 'white');
  
  return board;
}

/**
 * Gets the piece at a specific position on the board
 * @param {Array<Array<Piece|null>>} board - The game board
 * @param {number} row - The row index (0-7)
 * @param {number} col - The column index (0-7)
 * @returns {Piece|null} The piece at the position, or null if empty
 */
export function getPiece(board, row, col) {
  if (!isValidPosition(row, col)) {
    return null;
  }
  return board[row][col];
}

/**
 * Sets a piece at a specific position on the board
 * Returns a new board with the piece set (immutable)
 * @param {Array<Array<Piece|null>>} board - The game board
 * @param {number} row - The row index (0-7)
 * @param {number} col - The column index (0-7)
 * @param {Piece|null} piece - The piece to set, or null to clear
 * @returns {Array<Array<Piece|null>>} A new board with the piece set
 */
export function setPiece(board, row, col, piece) {
  if (!isValidPosition(row, col)) {
    return board;
  }
  
  // Create a deep copy of the board
  const newBoard = board.map(rowArray => [...rowArray]);
  newBoard[row][col] = piece;
  
  return newBoard;
}

/**
 * Checks if a position is within the board boundaries
 * @param {number} row - The row index
 * @param {number} col - The column index
 * @returns {boolean} True if the position is valid
 */
export function isValidPosition(row, col) {
  return row >= 0 && row < 8 && col >= 0 && col < 8;
}

/**
 * Checks if a square is empty
 * @param {Array<Array<Piece|null>>} board - The game board
 * @param {number} row - The row index
 * @param {number} col - The column index
 * @returns {boolean} True if the square is empty
 */
export function isEmpty(board, row, col) {
  return getPiece(board, row, col) === null;
}

/**
 * Checks if a square contains a piece of a specific color
 * @param {Array<Array<Piece|null>>} board - The game board
 * @param {number} row - The row index
 * @param {number} col - The column index
 * @param {string} color - The color to check for
 * @returns {boolean} True if the square contains a piece of the specified color
 */
export function hasPieceOfColor(board, row, col, color) {
  const piece = getPiece(board, row, col);
  return piece !== null && piece.color === color;
}
