# Battle Chess - Manual Testing Checklist

This document provides a comprehensive checklist for manually testing all requirements of the Battle Chess game.

## ✅ Requirement 1: Board Display and Initial Setup

### 1.1 - Display 8x8 Board with Alternating Colors
- [ ] Open the application
- [ ] Verify the board displays 8 rows and 8 columns (64 squares total)
- [ ] Verify squares alternate between light (amber-100) and dark (amber-700) colors
- [ ] Verify the checkerboard pattern is correct (top-left should be light)

### 1.2 - Initial Piece Placement
- [ ] Verify all 32 pieces are displayed at start
- [ ] Verify black pieces are on rows 0-1 (top)
- [ ] Verify white pieces are on rows 6-7 (bottom)
- [ ] Verify back rank order: Rook, Knight, Bishop, Queen, King, Bishop, Knight, Rook
- [ ] Verify 8 pawns per side on rows 1 (black) and 6 (white)

### 1.3 - Piece Visual Distinction
- [ ] Verify white pieces use light Unicode symbols (♔ ♕ ♖ ♗ ♘ ♙)
- [ ] Verify black pieces use dark Unicode symbols (♚ ♛ ♜ ♝ ♞ ♟)
- [ ] Verify pieces are clearly distinguishable by color

## ✅ Requirement 2: Piece Selection and Movement

### 2.1 - Piece Selection
- [ ] Click on a white pawn
- [ ] Verify the square highlights with a yellow ring (ring-4 ring-yellow-400)
- [ ] Click on a different white piece
- [ ] Verify selection moves to the new piece

### 2.2 - Move Attempt
- [ ] Select a white pawn
- [ ] Click on a valid destination square
- [ ] Verify the move is attempted and executed if valid
- [ ] Try clicking an invalid destination
- [ ] Verify the piece remains selected and doesn't move

### 2.3 - Selection Clearing
- [ ] Select a piece and make a valid move
- [ ] Verify the selection is cleared after the move completes
- [ ] Verify no square has the yellow ring highlight

## ✅ Requirement 3: Basic Chess Movement Rules

### 3.1 - Pawn Movement
- [ ] Select a white pawn in starting position (row 6)
- [ ] Verify it can move 1 or 2 squares forward
- [ ] Move the pawn, then try to move it again
- [ ] Verify it can only move 1 square forward after first move
- [ ] Position an enemy piece diagonally in front
- [ ] Verify the pawn can capture diagonally

### 3.2 - Rook Movement
- [ ] Move pawns to expose a rook
- [ ] Select the rook
- [ ] Verify it can move horizontally and vertically
- [ ] Verify it cannot move diagonally

### 3.3 - Knight Movement
- [ ] Select a knight (can move immediately from starting position)
- [ ] Verify it can move in L-shapes (2 squares + 1 square perpendicular)
- [ ] Verify it can jump over other pieces

### 3.4 - Bishop Movement
- [ ] Move pawns to expose a bishop
- [ ] Select the bishop
- [ ] Verify it can move diagonally
- [ ] Verify it cannot move horizontally or vertically

### 3.5 - Queen Movement
- [ ] Move pawns to expose the queen
- [ ] Select the queen
- [ ] Verify it can move horizontally, vertically, and diagonally

### 3.6 - King Movement
- [ ] Move pawns to expose the king
- [ ] Select the king
- [ ] Verify it can move one square in any direction (8 surrounding squares)

## ✅ Requirement 4: Battle Effects

### 4.1 - Battle Effect Display
- [ ] Set up a capture scenario (move pieces to enable capture)
- [ ] Execute a capture move
- [ ] Verify a battle animation plays (flash and shake effects)
- [ ] Verify the animation includes red/amber color flashes
- [ ] Verify the square shakes during the animation

### 4.2 - Captured Piece Removal
- [ ] After the battle effect completes
- [ ] Verify the captured piece is removed from the board
- [ ] Verify the capturing piece now occupies the destination square

### 4.3 - Animation Locking
- [ ] Execute a capture move to trigger battle animation
- [ ] While animation is playing, try to click other pieces
- [ ] Verify no new moves can be made during the animation
- [ ] Wait for animation to complete
- [ ] Verify moves can be made again after animation ends

## ✅ Requirement 5: Turn Management

### 5.1 - Turn Alternation
- [ ] Verify "Current Turn: ♔ White" is displayed at start
- [ ] Make a valid white move
- [ ] Verify turn changes to "Current Turn: ♚ Black"
- [ ] Make a valid black move
- [ ] Verify turn changes back to "Current Turn: ♔ White"

### 5.2 - Move Authorization
- [ ] When it's white's turn, try to select a black piece
- [ ] Verify the black piece cannot be selected
- [ ] When it's black's turn, try to select a white piece
- [ ] Verify the white piece cannot be selected

### 5.3 - Turn Display
- [ ] Verify the current player is always displayed correctly
- [ ] Verify the display updates immediately after each move
- [ ] Verify the correct chess piece symbol is shown (♔ for white, ♚ for black)

## ✅ Requirement 6: Game Reset

### 6.1 - Board Reset
- [ ] Make several moves to change the board state
- [ ] Click the "New Game" button
- [ ] Verify all pieces return to their starting positions
- [ ] Verify all 32 pieces are present

### 6.2 - Player Reset
- [ ] Play until it's black's turn
- [ ] Click the "New Game" button
- [ ] Verify the current turn resets to "Current Turn: ♔ White"

## ✅ Polish and Responsive Design

### Responsive Design
- [ ] Open the app on a mobile device or resize browser to mobile width (< 640px)
- [ ] Verify the board scales down appropriately (280px)
- [ ] Verify the layout remains usable
- [ ] Resize to tablet width (640px - 768px)
- [ ] Verify the board scales to 400px
- [ ] Resize to desktop width (> 1024px)
- [ ] Verify the board displays at full size (512px)
- [ ] Verify the title and game info are properly positioned at all sizes

### Hover Effects and Transitions
- [ ] Hover over squares on the board
- [ ] Verify opacity changes on hover
- [ ] Hover over the "New Game" button
- [ ] Verify the button color changes smoothly
- [ ] Click a square
- [ ] Verify the active:scale-95 effect works

### Spacing and Layout
- [ ] Verify proper spacing between board and game info
- [ ] Verify padding is consistent throughout
- [ ] Verify text is readable and well-spaced
- [ ] Verify the overall layout is visually balanced

### Error Handling
- [ ] Open browser console
- [ ] Verify no errors are displayed during normal gameplay
- [ ] To test error boundary (optional):
  - Temporarily modify code to throw an error
  - Verify the error boundary catches it and displays fallback UI
  - Verify the "Restart Game" button works

## ✅ Overall Game Flow Test

### Complete Game Scenario
1. [ ] Start the application
2. [ ] Verify initial board setup is correct
3. [ ] Select and move a white pawn forward 2 squares
4. [ ] Verify turn switches to black
5. [ ] Select and move a black pawn forward 2 squares
6. [ ] Verify turn switches to white
7. [ ] Move white pieces to set up a capture
8. [ ] Execute a capture move
9. [ ] Verify battle animation plays
10. [ ] Verify captured piece is removed
11. [ ] Continue playing for several more moves
12. [ ] Click "New Game"
13. [ ] Verify game resets completely
14. [ ] Play another game to verify consistency

## Test Results Summary

**Date Tested:** _________________

**Tester:** _________________

**Total Tests:** 60+

**Tests Passed:** _________________

**Tests Failed:** _________________

**Issues Found:** _________________

**Notes:**
_________________________________________________________________________________
_________________________________________________________________________________
_________________________________________________________________________________

