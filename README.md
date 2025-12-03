# Battle Chess ♔♚

A simplified web-based chess game with animated battle effects when pieces capture each other. Built with React, Vite, and Tailwind CSS.

![Battle Chess](https://img.shields.io/badge/React-19.2.0-blue) ![Vite](https://img.shields.io/badge/Vite-7.2.4-purple) ![Tailwind](https://img.shields.io/badge/Tailwind-4.1.17-cyan)

## ✨ Features

- **Classic Chess Gameplay**: Play chess with standard piece movement rules
- **Battle Animations**: Exciting visual effects when pieces capture each other
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
- **Turn Management**: Automatic turn switching between white and black
- **Game Reset**: Start a new game anytime with the click of a button
- **Modern UI**: Clean, polished interface with smooth transitions and hover effects

## 🎮 How to Play

1. **Select a Piece**: Click on any piece of your color to select it (highlighted with a yellow ring)
2. **Make a Move**: Click on a destination square to move the selected piece
3. **Capture Pieces**: Move your piece to an enemy piece's square to capture it with a battle animation
4. **Take Turns**: White moves first, then players alternate turns
5. **New Game**: Click the "New Game" button to reset the board

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>

# Navigate to the project directory
cd kiro-workshop

# Install dependencies
npm install
```

### Running the Application

```bash
# Start the development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The application will be available at `http://localhost:5173`

## 🧪 Testing

```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test:watch
```

The project includes:
- **Integration Tests**: Full game flow testing
- **Requirements Verification Tests**: Ensures all requirements are met
- **Property-Based Tests**: Available for comprehensive validation (optional tasks)

See `TESTING_CHECKLIST.md` for a complete manual testing guide.

## 📁 Project Structure

```
kiro-workshop/
├── src/
│   ├── components/          # React components
│   │   ├── Board.jsx        # Chess board grid
│   │   ├── Square.jsx       # Individual squares
│   │   ├── Piece.jsx        # Chess pieces
│   │   ├── GameInfo.jsx     # Game status and controls
│   │   └── ErrorBoundary.jsx # Error handling
│   ├── utils/               # Game logic utilities
│   │   ├── gameLogic.js     # Board initialization
│   │   ├── moveValidation.js # Move validation
│   │   └── pieceMovement.js  # Piece-specific rules
│   ├── styles/              # CSS styles
│   │   └── animations.css   # Battle animations
│   ├── test/                # Test files
│   │   ├── integration.test.jsx
│   │   └── requirements-verification.test.jsx
│   ├── App.jsx              # Root component
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── .kiro/specs/             # Feature specifications
│   └── battle-chess/
│       ├── requirements.md  # Requirements document
│       ├── design.md        # Design document
│       └── tasks.md         # Implementation tasks
├── TESTING_CHECKLIST.md     # Manual testing guide
└── README.md                # This file
```

## 🎨 Technologies Used

- **React 19.2.0**: UI component library
- **Vite 7.2.4**: Fast build tool and dev server
- **Tailwind CSS 4.1.17**: Utility-first CSS framework
- **Vitest 4.0.15**: Testing framework
- **fast-check 4.3.0**: Property-based testing library

## 📋 Requirements Coverage

All requirements from the specification are fully implemented:

- ✅ **Requirement 1**: Board display and initial setup
- ✅ **Requirement 2**: Piece selection and movement
- ✅ **Requirement 3**: Basic chess movement rules (all pieces)
- ✅ **Requirement 4**: Battle effects for captures
- ✅ **Requirement 5**: Turn management
- ✅ **Requirement 6**: Game reset functionality

## 🎯 Future Enhancements

Potential features for future development:
- En passant capture
- Castling
- Pawn promotion
- Check and checkmate detection
- Move history and undo
- AI opponent
- Multiplayer over network
- Sound effects
- More elaborate battle animations

## 📝 License

This project is part of a live coding demonstration for AWS re:Invent 2024.

## 🤝 Contributing

This is a demonstration project. Feel free to fork and experiment!

---

Built with ❤️ using React, Vite, and Tailwind CSS
