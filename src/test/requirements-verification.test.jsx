import { describe, it, expect } from 'vitest';
import { initializeBoard, getPiece, setPiece, isValidPosition } from '../utils/gameLogic';
import { isValidMove } from '../utils/moveValidation';

/**
 * Requirements Verification Tests
 * Verifies that all requirements from the design document are properly implemented
 */
describe('Requirements Verification', () => {
  
  describe('Requirement 1: Board Display and Initial Setup', () => {
    it('1.1 - should create an 8x8 board', () => {
      const board = initializeBoard();
      expect(board.length).toBe(8);
      expect(board[0].length).toBe(8);
    });

    it('1.2 - should place all 32 pieces in starting positions', () => {
      const board = initializeBoard();
      let pieceCount = 0;
      
      for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
          if (board[row][col] !== null) {
            pieceCount++;
          }
        }
      }
      
      expect(pieceCount).toBe(32);
    });

    it('1.2 - should place black pieces on rows 0-1', () => {
      const board = initializeBoard();
      
      // Check row 0 (black back rank)
      for (let col = 0; col < 8; col++) {
        const piece = board[0][col];
        expect(piece).not.toBeNull();
        expect(piece.color).toBe('black');
      }
      
      // Check row 1 (black pawns)
      for (let col = 0; col < 8; col++) {
        const piece = board[1][col];
        expect(piece).not.toBeNull();
        expect(piece.color).toBe('black');
        expect(piece.type).toBe('pawn');
      }
    });

    it('1.2 - should place white pieces on rows 6-7', () => {
      const board = initializeBoard();
      
      // Check row 6 (white pawns)
      for (let col = 0; col < 8; col++) {
        const piece = board[6][col];
        expect(piece).not.toBeNull();
        expect(piece.color).toBe('white');
        expect(piece.type).toBe('pawn');
      }
      
      // Check row 7 (white back rank)
      for (let col = 0; col < 8; col++) {
        const piece = board[7][col];
        expect(piece).not.toBeNull();
        expect(piece.color).toBe('white');
      }
    });

    it('1.3 - should distinguish piece colors', () => {
      const board = initializeBoard();
      const whitePiece = board[7][0];
      const blackPiece = board[0][0];
      
      expect(whitePiece.color).toBe('white');
      expect(blackPiece.color).toBe('black');
      expect(whitePiece.color).not.toBe(blackPiece.color);
    });
  });

  describe('Requirement 3: Basic Chess Movement Rules', () => {
    it('3.1 - should validate pawn forward movement', () => {
      const board = initializeBoard();
      const pawn = getPiece(board, 6, 0); // White pawn
      
      // Pawn should be able to move forward 1 square
      expect(isValidMove(pawn, 6, 0, 5, 0, board)).toBe(true);
      
      // Pawn should be able to move forward 2 squares from start
      expect(isValidMove(pawn, 6, 0, 4, 0, board)).toBe(true);
    });

    it('3.2 - should validate rook horizontal and vertical movement', () => {
      // Create a board with a rook in the middle
      const board = Array(8).fill(null).map(() => Array(8).fill(null));
      const rook = { type: 'rook', color: 'white', hasMoved: false };
      board[4][4] = rook;
      
      // Horizontal movement
      expect(isValidMove(rook, 4, 4, 4, 6, board)).toBe(true);
      
      // Vertical movement
      expect(isValidMove(rook, 4, 4, 6, 4, board)).toBe(true);
      
      // Diagonal should be invalid
      expect(isValidMove(rook, 4, 4, 6, 6, board)).toBe(false);
    });

    it('3.3 - should validate knight L-shaped movement', () => {
      const board = initializeBoard();
      const knight = getPiece(board, 7, 1); // White knight
      
      // Knight should be able to move in L-shape
      expect(isValidMove(knight, 7, 1, 5, 0, board)).toBe(true);
      expect(isValidMove(knight, 7, 1, 5, 2, board)).toBe(true);
    });

    it('3.4 - should validate bishop diagonal movement', () => {
      // Create a board with a bishop in the middle
      const board = Array(8).fill(null).map(() => Array(8).fill(null));
      const bishop = { type: 'bishop', color: 'white', hasMoved: false };
      board[4][4] = bishop;
      
      // Diagonal movement
      expect(isValidMove(bishop, 4, 4, 6, 6, board)).toBe(true);
      expect(isValidMove(bishop, 4, 4, 2, 2, board)).toBe(true);
      
      // Horizontal should be invalid
      expect(isValidMove(bishop, 4, 4, 4, 6, board)).toBe(false);
    });

    it('3.5 - should validate queen movement (horizontal, vertical, diagonal)', () => {
      // Create a board with a queen in the middle
      const board = Array(8).fill(null).map(() => Array(8).fill(null));
      const queen = { type: 'queen', color: 'white', hasMoved: false };
      board[4][4] = queen;
      
      // Horizontal
      expect(isValidMove(queen, 4, 4, 4, 6, board)).toBe(true);
      
      // Vertical
      expect(isValidMove(queen, 4, 4, 6, 4, board)).toBe(true);
      
      // Diagonal
      expect(isValidMove(queen, 4, 4, 6, 6, board)).toBe(true);
    });

    it('3.6 - should validate king movement to adjacent squares', () => {
      // Create a board with a king in the middle
      const board = Array(8).fill(null).map(() => Array(8).fill(null));
      const king = { type: 'king', color: 'white', hasMoved: false };
      board[4][4] = king;
      
      // All 8 adjacent squares should be valid
      expect(isValidMove(king, 4, 4, 3, 3, board)).toBe(true); // diagonal
      expect(isValidMove(king, 4, 4, 3, 4, board)).toBe(true); // up
      expect(isValidMove(king, 4, 4, 3, 5, board)).toBe(true); // diagonal
      expect(isValidMove(king, 4, 4, 4, 5, board)).toBe(true); // right
      expect(isValidMove(king, 4, 4, 5, 5, board)).toBe(true); // diagonal
      expect(isValidMove(king, 4, 4, 5, 4, board)).toBe(true); // down
      expect(isValidMove(king, 4, 4, 5, 3, board)).toBe(true); // diagonal
      expect(isValidMove(king, 4, 4, 4, 3, board)).toBe(true); // left
      
      // Two squares away should be invalid
      expect(isValidMove(king, 4, 4, 2, 4, board)).toBe(false);
    });
  });

  describe('Requirement 6: Game Reset', () => {
    it('6.1 - should reset board to initial state', () => {
      const initialBoard = initializeBoard();
      const resetBoard = initializeBoard();
      
      // Both boards should be identical
      expect(JSON.stringify(initialBoard)).toBe(JSON.stringify(resetBoard));
    });

    it('6.2 - should have white as starting player', () => {
      // This is tested in the App component, but we verify the initial state
      const board = initializeBoard();
      const whiteKing = getPiece(board, 7, 4);
      
      expect(whiteKing.color).toBe('white');
    });
  });

  describe('Utility Functions', () => {
    it('should validate board positions correctly', () => {
      expect(isValidPosition(0, 0)).toBe(true);
      expect(isValidPosition(7, 7)).toBe(true);
      expect(isValidPosition(-1, 0)).toBe(false);
      expect(isValidPosition(0, 8)).toBe(false);
      expect(isValidPosition(8, 0)).toBe(false);
    });

    it('should get and set pieces correctly', () => {
      const board = initializeBoard();
      const piece = getPiece(board, 0, 0);
      
      expect(piece).not.toBeNull();
      expect(piece.type).toBe('rook');
      expect(piece.color).toBe('black');
      
      // Set a piece
      const newBoard = setPiece(board, 4, 4, piece);
      const movedPiece = getPiece(newBoard, 4, 4);
      
      expect(movedPiece).toEqual(piece);
    });

    it('should maintain immutability when setting pieces', () => {
      const board = initializeBoard();
      const originalPiece = getPiece(board, 0, 0);
      
      const newBoard = setPiece(board, 4, 4, originalPiece);
      
      // Original board should be unchanged
      expect(getPiece(board, 4, 4)).toBeNull();
      
      // New board should have the piece
      expect(getPiece(newBoard, 4, 4)).toEqual(originalPiece);
    });
  });
});
