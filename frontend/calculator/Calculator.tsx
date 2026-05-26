import React, { useState } from 'react';
import './Calculator.css';

type Operation = '+' | '-' | '*' | '/' | null;

export const Calculator: React.FC = () => {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<Operation>(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);
  const [history, setHistory] = useState<string[]>([]);

  const handleNumberClick = (num: string) => {
    if (waitingForNewValue) {
      setDisplay(num);
      setWaitingForNewValue(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const handleDecimal = () => {
    if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const handleOperation = (op: Operation) => {
    const currentValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(currentValue);
    } else if (operation) {
      const result = performCalculation(previousValue, currentValue, operation);
      setDisplay(String(result));
      setPreviousValue(result);
    }

    setOperation(op);
    setWaitingForNewValue(true);
  };

  const performCalculation = (prev: number, current: number, op: Operation): number => {
    switch (op) {
      case '+':
        return prev + current;
      case '-':
        return prev - current;
      case '*':
        return prev * current;
      case '/':
        return current !== 0 ? prev / current : 0;
      default:
        return current;
    }
  };

  const handleEquals = () => {
    if (operation && previousValue !== null) {
      const currentValue = parseFloat(display);
      const result = performCalculation(previousValue, currentValue, operation);
      const historyEntry = `${previousValue} ${operation} ${currentValue} = ${result}`;

      setHistory([historyEntry, ...history.slice(0, 9)]);
      setDisplay(String(result));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForNewValue(true);
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForNewValue(false);
  };

  const handleBackspace = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
    }
  };

  const handlePercent = () => {
    const currentValue = parseFloat(display);
    setDisplay(String(currentValue / 100));
  };

  const handleToggleSign = () => {
    const currentValue = parseFloat(display);
    setDisplay(String(-currentValue));
  };

  const Button: React.FC<{
    label: string;
    onClick: () => void;
    className?: string;
  }> = ({ label, onClick, className = '' }) => (
    <button onClick={onClick} className={`calculator-button ${className}`}>
      {label}
    </button>
  );

  return (
    <div className="calculator-container">
      <div className="calculator">
        <div className="calculator-display">{display}</div>

        <div className="calculator-grid">
          <Button label="C" onClick={handleClear} className="operator" />
          <Button label="⌫" onClick={handleBackspace} className="operator" />
          <Button label="%" onClick={handlePercent} className="operator" />
          <Button label="÷" onClick={() => handleOperation('/')} className="operator" />

          <Button label="7" onClick={() => handleNumberClick('7')} />
          <Button label="8" onClick={() => handleNumberClick('8')} />
          <Button label="9" onClick={() => handleNumberClick('9')} />
          <Button label="×" onClick={() => handleOperation('*')} className="operator" />

          <Button label="4" onClick={() => handleNumberClick('4')} />
          <Button label="5" onClick={() => handleNumberClick('5')} />
          <Button label="6" onClick={() => handleNumberClick('6')} />
          <Button label="−" onClick={() => handleOperation('-')} className="operator" />

          <Button label="1" onClick={() => handleNumberClick('1')} />
          <Button label="2" onClick={() => handleNumberClick('2')} />
          <Button label="3" onClick={() => handleNumberClick('3')} />
          <Button label="+" onClick={() => handleOperation('+')} className="operator" />

          <Button label="+/−" onClick={handleToggleSign} className="special" />
          <Button label="0" onClick={() => handleNumberClick('0')} className="wide" />
          <Button label="." onClick={handleDecimal} className="special" />
          <Button label="=" onClick={handleEquals} className="equals" />
        </div>
      </div>

      {history.length > 0 && (
        <div className="calculator-history">
          <h3>History</h3>
          <ul>
            {history.map((entry, i) => (
              <li key={i}>{entry}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Calculator;
