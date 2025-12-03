/**
 * Piece Movement Rules for Battle Chess
 * Contains piece-specific movement validation logic
 */

import { isValidPosition, isEmpty, hasPieceOfColor } from './gameLogic.js';

/**
 * Gets valid moves for a pawn
 * Pawns move forward one square, two squares from starting position,
 * and capture diagonally
 * 
 * @param {Object} piece - The pawn piece
 * @param {number} row - Current row position
 * @param {number} col - Current column position
 * @param {Array<Array<Piece|null>>} board - The game board
 * @returns {Array<{row: number, col: number}>} Array of valid move positions
 */
export function getPawnMoves(piece, row, col, board) {
  const moves = [];
  const direction = piece.color === 'white' ? -1 : 1; // White moves up (negative), black moves down (positive)
  const startRow = piece.color === 'white' ? 6 : 1;
  
  // Forward one square
  const oneForward = row + direction;
  if (isValidPosition(oneForward, col) && isEmpty(board, oneForward, col)) {
    moves.push({ row: oneForward, col });
    
    // Forward two squares from starting position
    if (row === startRow && !piece.hasMoved) {
      const twoForward = row + (2 * direction);
      if (isValidPosition(twoForward, col) && isEmpty(board, twoForward, col)) {
        moves.push({ row: twoForward, col });
      }
    }
  }
  
  // Diagonal captures
  const captureLeft = col - 1;
  const captureRight = col + 1;
  const captureRow = row + direction;
  
  if (isValidPosition(captureRow, captureLeft)) {
    const enemyColor = piece.color === 'white' ? 'black' : 'white';
    if (hasPieceOfColor(board, captureRow, captureLeft, enemyColor)) {
      moves.push({ row: captureRow, col: captureLeft });
    }
  }
  
  if (isValidPosition(captureRow, captureRight)) {
    const enemyColor = piece.color === 'white' ? 'black' : 'white';
    if (hasPieceOfColor(board, captureRow, captureRight, enemyColor)) {
      moves.push({ row: captureRow, col: captureRight });
    }
  }
  
  return moves;
}

/**
 * Gets valid moves for a rook
 * Rooks move horizontally and vertically any number of squares
 * 
 * @param {Object} piece - The rook piece
 * @param {number} row - Current row position
 * @param {number} col - Current column position
 * @param {Array<Array<Piece|null>>} board - The game board
 * @returns {Array<{row: number, col: number}>} Array of valid move positions
 */
export function getRookMoves(piece, row, col, board) {
  const moves = [];
  const directions = [
    { dr: -1, dc: 0 },  // Up
    { dr: 1, dc: 0 },   // Down
    { dr: 0, dc: -1 },  // Left
    { dr: 0, dc: 1 }    // Right
  ];
  
  for (const { dr, dc } of directions) {
    let newRow = row + dr;
    let newCol = col + dc;
    
    while (isValidPosition(newRow, newCol)) {
      if (isEmpty(board, newRow, newCol)) {
        moves.push({ row: newRow, col: newCol });
      } else {
        // Blocked by a piece
        const enemyColor = piece.color === 'white' ? 'black' : 'white';
        if (hasPieceOfColor(board, newRow, newCol, enemyColor)) {
          moves.push({ row: newRow, col: newCol }); // Can capture
        }
        break; // Can't move further in this direction
      }
      
      newRow += dr;
      newCol += dc;
    }
  }
  
  return moves;
}

/**
 * Gets valid moves for a knight
 * Knights move in an L-shape: 2 squares in one direction, 1 square perpendicular
 * 
 * @param {Object} piece - The knight piece
 * @param {number} row - Current row position
 * @param {number} col - Current column position
 * @param {Array<Array<Piece|null>>} board - The game board
 * @returns {Array<{row: number, col: number}>} Array of valid move positions
 */
export function getKnightMoves(piece, row, col, board) {
  const moves = [];
  const knightMoves = [
    { dr: -2, dc: -1 }, { dr: -2, dc: 1 },
    { dr: -1, dc: -2 }, { dr: -1, dc: 2 },
    { dr: 1, dc: -2 },  { dr: 1, dc: 2 },
    { dr: 2, dc: -1 },  { dr: 2, dc: 1 }
  ];
  
  for (const { dr, dc } of knightMoves) {
    const newRow = row + dr;
    const newCol = col + dc;
    
    if (isValidPosition(newRow, newCol)) {
      if (isEmpty(board, newRow, newCol)) {
        moves.push({ row: newRow, col: newCol });
      } else {
        const enemyColor = piece.color === 'white' ? 'black' : 'white';
        if (hasPieceOfColor(board, newRow, newCol, enemyColor)) {
          moves.push({ row: newRow, col: newCol }); // Can capture
        }
      }
    }
  }
  
  return moves;
}

/**
 * Gets valid moves for a bishop
 * Bishops move diagonally any number of squares
 * 
 * @param {Object} piece - The bishop piece
 * @param {number} row - Current row position
 * @param {number} col - Current column position
 * @param {Array<Array<Piece|null>>} board - The game board
 * @returns {Array<{row: number, col: number}>} Array of valid move positions
 */
export function getBishopMoves(piece, row, col, board) {
  const moves = [];
  const directions = [
    { dr: -1, dc: -1 },  // Up-left
    { dr: -1, dc: 1 },   // Up-right
    { dr: 1, dc: -1 },   // Down-left
    { dr: 1, dc: 1 }     // Down-right
  ];
  
  for (const { dr, dc } of directions) {
    let newRow = row + dr;
    let newCol = col + dc;
    
    while (isValidPosition(newRow, newCol)) {
      if (isEmpty(board, newRow, newCol)) {
        moves.push({ row: newRow, col: newCol });
      } else {
        // Blocked by a piece
        const enemyColor = piece.color === 'white' ? 'black' : 'white';
        if (hasPieceOfColor(board, newRow, newCol, enemyColor)) {
          moves.push({ row: newRow, col: newCol }); // Can capture
        }
        break; // Can't move further in this direction
      }
      
      newRow += dr;
      newCol += dc;
    }
  }
  
  return moves;
}

/**
 * Gets valid moves for a queen
 * Queens combine rook and bishop movement (horizontal, vertical, and diagonal)
 * 
 * @param {Object} piece - The queen piece
 * @param {number} row - Current row position
 * @param {number} col - Current column position
 * @param {Array<Array<Piece|null>>} board - The game board
 * @returns {Array<{row: number, col: number}>} Array of valid move positions
 */
export function getQueenMoves(piece, row, col, board) {
  // Queen moves are combination of rook and bishop moves
  const rookMoves = getRookMoves(piece, row, col, board);
  const bishopMoves = getBishopMoves(piece, row, col, board);
  
  return [...rookMoves, ...bishopMoves];
}

/**
 * Gets valid moves for a king
 * Kings move one square in any direction (horizontal, vertical, or diagonal)
 * 
 * @param {Object} piece - The king piece
 * @param {number} row - Current row position
 * @param {number} col - Current column position
 * @param {Array<Array<Piece|null>>} board - The game board
 * @returns {Array<{row: number, col: number}>} Array of valid move positions
 */
export function getKingMoves(piece, row, col, board) {
  const moves = [];
  const directions = [
    { dr: -1, dc: -1 }, { dr: -1, dc: 0 }, { dr: -1, dc: 1 },
    { dr: 0, dc: -1 },                      { dr: 0, dc: 1 },
    { dr: 1, dc: -1 },  { dr: 1, dc: 0 },  { dr: 1, dc: 1 }
  ];
  
  for (const { dr, dc } of directions) {
    const newRow = row + dr;
    const newCol = col + dc;
    
    if (isValidPosition(newRow, newCol)) {
      if (isEmpty(board, newRow, newCol)) {
        moves.push({ row: newRow, col: newCol });
      } else {
        const enemyColor = piece.color === 'white' ? 'black' : 'white';
        if (hasPieceOfColor(board, newRow, newCol, enemyColor)) {
          moves.push({ row: newRow, col: newCol }); // Can capture
        }
      }
    }
  }
  
  return moves;
}
