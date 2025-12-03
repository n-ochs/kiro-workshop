/**
 * Move Validation for Battle Chess
 * Validates whether a proposed move is legal
 */

import {
  getPawnMoves,
  getRookMoves,
  getKnightMoves,
  getBishopMoves,
  getQueenMoves,
  getKingMoves
} from './pieceMovement.js';

/**
 * Gets all valid moves for a piece at a given position
 * 
 * @param {Object} piece - The piece to get moves for
 * @param {number} row - Current row position
 * @param {number} col - Current column position
 * @param {Array<Array<Piece|null>>} board - The game board
 * @returns {Array<{row: number, col: number}>} Array of valid move positions
 */
export function getValidMoves(piece, row, col, board) {
  if (!piece) {
    return [];
  }
  
  switch (piece.type) {
    case 'pawn':
      return getPawnMoves(piece, row, col, board);
    case 'rook':
      return getRookMoves(piece, row, col, board);
    case 'knight':
      return getKnightMoves(piece, row, col, board);
    case 'bishop':
      return getBishopMoves(piece, row, col, board);
    case 'queen':
      return getQueenMoves(piece, row, col, board);
    case 'king':
      return getKingMoves(piece, row, col, board);
    default:
      return [];
  }
}

/**
 * Validates whether a move from one position to another is legal
 * 
 * @param {Object} piece - The piece being moved
 * @param {number} fromRow - Starting row position
 * @param {number} fromCol - Starting column position
 * @param {number} toRow - Destination row position
 * @param {number} toCol - Destination column position
 * @param {Array<Array<Piece|null>>} board - The game board
 * @returns {boolean} True if the move is valid
 */
export function isValidMove(piece, fromRow, fromCol, toRow, toCol, board) {
  if (!piece) {
    return false;
  }
  
  // Get all valid moves for this piece
  const validMoves = getValidMoves(piece, fromRow, fromCol, board);
  
  // Check if the destination is in the list of valid moves
  return validMoves.some(move => move.row === toRow && move.col === toCol);
}
