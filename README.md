# BrainRacers - Closest Value Race

A standalone playable prototype for a new math game module in the BrainRacers educational platform.

## Features

- **Topics Selection Screen**: Browse and select game topics with grade level selection
- **Start Screen**: Motivational screen with mascot and start button
- **Gameplay Screen**: Interactive math game with timer, scoring, and feedback
- **Results Screen**: Summary of performance with play again option

## Game Mechanics

- **Closest Value Race**: Players must choose the mathematical expression closest to a target number
- **Scoring**: 
  - Correct: +100 points + time bonus (remaining seconds × 5)
  - Wrong: -25 points
- **Coins**: +1 coin per correct answer
- **Timer**: 20 seconds per question with smooth countdown
- **Questions**: 10 questions per game run

## Grade Levels

- **Grades 3-4**: Addition, subtraction, and small multiplication (results 20-200)
- **Grades 5-6**: Addition, subtraction, multiplication, and division (results 50-500)

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # React components
│   ├── TopicsScreen.tsx
│   ├── StartScreen.tsx
│   ├── GameplayScreen.tsx
│   ├── ResultsModal.tsx
│   ├── TopicCard.tsx
│   ├── OptionButton.tsx
│   ├── QuestionBoard.tsx
│   └── GameHUD.tsx
├── game/               # Game logic
│   └── closestValueGenerator.ts
├── styles/             # Global styles and tokens
│   ├── global.css
│   └── tokens.css
├── App.tsx             # Main app component
└── main.tsx            # Entry point
```

## Design System

The UI matches the BrainRacers design system:
- Dark doodle background pattern
- Teal/cyan color scheme with gradients
- Rounded cards and buttons
- Glow effects on primary buttons
- Consistent spacing and typography

## Integration Notes

This is a standalone prototype. For integration with the main BrainRacers app:

1. Replace placeholder assets (mascot, icons) with actual BrainRacers assets
2. Integrate with BrainRacers session API (see TODO comments in code)
3. Connect to user authentication system
4. Sync scores and coins with backend
5. Add audio system integration
6. Connect to topic/subject API endpoints

## License

Part of the BrainRacers educational platform.

