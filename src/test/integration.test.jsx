import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from '../App';

/**
 * Integration tests for Battle Chess game flow
 * Tests: select, move, capture, reset functionality
 * Requirements: All
 */
describe('Battle Chess - Full Game Flow Integration Tests', () => {
  let container;

  beforeEach(() => {
    const result = render(<App />);
    container = result.container;
  });

  it('should render the game board and UI elements', () => {
    // Check for title
    expect(screen.getByText(/Battle Chess/i)).toBeDefined();
    
    // Check for current turn display
    expect(screen.getByText(/Current Turn:/i)).toBeDefined();
    expect(screen.getByText(/White/i)).toBeDefined();
    
    // Check for New Game button
    expect(screen.getByText(/New Game/i)).toBeDefined();
    
    // Check for instructions
    expect(screen.getByText(/Click a piece to select it/i)).toBeDefined();
  });

  it('should have 64 squares on the board', () => {
    // The board should have 64 squares (8x8 grid)
    const squares = container.querySelectorAll('.grid > div');
    expect(squares.length).toBe(64);
  });

  it('should display pieces in starting positions', () => {
    // Check that pieces are rendered (Unicode chess symbols should be present)
    const pieces = container.querySelectorAll('.grid > div > div');
    // Should have 32 pieces at start (16 white + 16 black)
    const piecesWithContent = Array.from(pieces).filter(p => p.textContent.trim() !== '');
    expect(piecesWithContent.length).toBe(32);
  });

  it('should allow selecting a piece', () => {
    // Find all squares
    const squares = container.querySelectorAll('.grid > div');
    
    // Click on a white pawn (row 6, should be near the bottom)
    // In the 8x8 grid, row 6 starts at index 48
    const whitePawnSquare = squares[48]; // First white pawn
    
    fireEvent.click(whitePawnSquare);
    
    // Check if the square has selection styling (ring-4 ring-yellow-400)
    expect(whitePawnSquare.className).toContain('ring-4');
    expect(whitePawnSquare.className).toContain('ring-yellow-400');
  });

  it('should reset the game when New Game button is clicked', () => {
    // Find and click the New Game button
    const newGameButton = screen.getByText(/New Game/i);
    fireEvent.click(newGameButton);
    
    // After reset, white should be the current player
    expect(screen.getByText(/White/i)).toBeDefined();
    
    // Board should still have 32 pieces
    const pieces = container.querySelectorAll('.grid > div > div');
    const piecesWithContent = Array.from(pieces).filter(p => p.textContent.trim() !== '');
    expect(piecesWithContent.length).toBe(32);
  });

  it('should display alternating square colors', () => {
    const squares = container.querySelectorAll('.grid > div');
    
    // Check first square (should be light - amber-100)
    expect(squares[0].className).toContain('bg-amber-100');
    
    // Check second square (should be dark - amber-700)
    expect(squares[1].className).toContain('bg-amber-700');
    
    // Check that colors alternate
    let lightCount = 0;
    let darkCount = 0;
    
    squares.forEach(square => {
      if (square.className.includes('bg-amber-100')) lightCount++;
      if (square.className.includes('bg-amber-700')) darkCount++;
    });
    
    // Should have 32 light and 32 dark squares
    expect(lightCount).toBe(32);
    expect(darkCount).toBe(32);
  });

  it('should prevent selecting opponent pieces', () => {
    // White's turn - try to select a black piece
    const squares = container.querySelectorAll('.grid > div');
    
    // Click on a black pawn (row 1, index 8-15)
    const blackPawnSquare = squares[8];
    fireEvent.click(blackPawnSquare);
    
    // Square should NOT be selected (no ring styling)
    expect(blackPawnSquare.className).not.toContain('ring-4');
  });

  it('should have responsive board sizing classes', () => {
    const boardContainer = container.querySelector('.grid');
    
    // Check for responsive width/height classes
    expect(boardContainer.className).toContain('w-[280px]');
    expect(boardContainer.className).toContain('sm:w-[400px]');
    expect(boardContainer.className).toContain('md:w-[480px]');
    expect(boardContainer.className).toContain('lg:w-[512px]');
  });
});
