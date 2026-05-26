# Calculator Component

A professional React calculator component with full arithmetic operations, history tracking, and responsive design.

## Features

- ✅ Basic arithmetic (addition, subtraction, multiplication, division)
- ✅ Decimal number support
- ✅ Percentage calculation
- ✅ Sign toggle (+/−)
- ✅ Backspace functionality
- ✅ Clear (C) button
- ✅ Calculation history (last 10 operations)
- ✅ Chain operations
- ✅ Division by zero handling
- ✅ Responsive design

## Component API

```tsx
import { Calculator } from './Calculator';

export default function App() {
  return <Calculator />;
}
```

## State Management

The calculator uses React hooks to manage:
- `display`: Current display value
- `previousValue`: Value before operator
- `operation`: Current operation (+, −, ×, ÷)
- `waitingForNewValue`: Flag for when to replace display on next input
- `history`: Array of calculation history (max 10 entries)

## Calculation Logic

Supports:
- Basic operations: `+`, `−`, `×`, `÷`
- Decimal arithmetic
- Percentage conversion
- Sign toggling
- History preservation

## Styling

- Dark theme (blue/dark background)
- Color-coded buttons:
  - Blue: Numbers
  - Orange: Operations
  - Green: Equals
  - Purple: Special functions
- Smooth animations and transitions
- Responsive grid layout

## Testing

Includes 13 comprehensive unit tests covering:
- Basic number input
- All arithmetic operations
- Decimal handling
- Clear/backspace
- Percentage conversion
- Sign toggle
- History tracking
- Operation chaining
- Edge cases (division by zero)

Run tests with:
```bash
npm test -- Calculator.test.tsx
```

## Browser Support

- Modern Chrome/Firefox/Safari
- Edge
- Mobile browsers

## Accessibility

- Keyboard friendly buttons
- Clear visual feedback
- High contrast colors
- Semantic HTML structure

## Performance

- Efficient state updates
- Memoized calculations
- CSS transitions instead of JavaScript animations
- Minimal re-renders

## Future Enhancements

- Scientific calculator mode (sin, cos, log, etc.)
- Keyboard input support
- Custom themes
- Export calculation history
- Calculation memory (M+, M−, MR, MC)
- RPN mode (Reverse Polish Notation)
