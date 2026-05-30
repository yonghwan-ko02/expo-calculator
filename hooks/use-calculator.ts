import { useState } from 'react';
import { useHistory } from './use-calculator-history';

export function useCalculator() {
  const [expression, setExpression] = useState<string>('');
  const [result, setResult] = useState<string>('');
  const [isRadians, setIsRadians] = useState<boolean>(true);
  const [isScientific, setIsScientific] = useState<boolean>(false);
  const [isEvaluated, setIsEvaluated] = useState<boolean>(false);
  const { addHistoryItem } = useHistory();

  // Helper functions for safe expression evaluation
  const helpers = {
    sinRad: Math.sin,
    cosRad: Math.cos,
    tanRad: Math.tan,
    sinDeg: (x: number) => Math.sin((x * Math.PI) / 180),
    cosDeg: (x: number) => Math.cos((x * Math.PI) / 180),
    tanDeg: (x: number) => Math.tan((x * Math.PI) / 180),
    sqrt: Math.sqrt,
    log: Math.log10,
    ln: Math.log,
    PI: Math.PI,
    E: Math.E,
  };

  const calculate = (exprToEval = expression): string => {
    if (!exprToEval || exprToEval.trim() === '') return '';

    try {
      // 1. Replace trig/log/sqrt FIRST before touching single-char replacements
      // This prevents corrupting function names.
      let formatted = exprToEval;

      // Replace trig based on mode
      const trigMode = isRadians ? 'Rad' : 'Deg';
      formatted = formatted
        .replace(/sin\(/g, `__SIN__(`)
        .replace(/cos\(/g, `__COS__(`)
        .replace(/tan\(/g, `__TAN__(`)
        .replace(/log\(/g, `__LOG__(`)
        .replace(/ln\(/g, `__LN__(`)
        .replace(/√\(/g, `__SQRT__(`);

      // Replace display operators
      formatted = formatted
        .replace(/×/g, '*')
        .replace(/÷/g, '/');

      // Replace standalone π (not inside a word)
      formatted = formatted.replace(/π/g, `(__PI__)`);

      // Replace standalone e — only if preceded/followed by operator, digit, bracket, or start/end
      // Use word boundary: match 'e' not preceded or followed by a letter or underscore
      formatted = formatted.replace(/(?<![a-zA-Z_])e(?![a-zA-Z_])/g, `(__E__)`);

      // Handle power operator ^ to **
      formatted = formatted.replace(/\^/g, '**');

      // 2. Count parentheses and auto-close open brackets
      const openBrackets = (formatted.match(/\(/g) || []).length;
      const closeBrackets = (formatted.match(/\)/g) || []).length;
      if (openBrackets > closeBrackets) {
        formatted += ')'.repeat(openBrackets - closeBrackets);
      }

      // 3. Now replace placeholders with actual helper calls
      formatted = formatted
        .replace(/__SIN__/g, `helpers.sin${trigMode}`)
        .replace(/__COS__/g, `helpers.cos${trigMode}`)
        .replace(/__TAN__/g, `helpers.tan${trigMode}`)
        .replace(/__LOG__/g, `helpers.log`)
        .replace(/__LN__/g, `helpers.ln`)
        .replace(/__SQRT__/g, `helpers.sqrt`)
        .replace(/__PI__/g, `helpers.PI`)
        .replace(/__E__/g, `helpers.E`);

      // 4. Validate for security — strip safe tokens and see if anything illegal remains
      let validationStr = formatted;
      const safePatterns = [
        /helpers\.(PI|E|sqrt|sinRad|sinDeg|cosRad|cosDeg|tanRad|tanDeg|log|ln)/g,
        /[0-9.+\-*/%()\s]/g,
        /\*\*/g, // power
      ];
      safePatterns.forEach((regex) => {
        validationStr = validationStr.replace(regex, '');
      });

      if (validationStr.trim().length > 0) {
        throw new Error('Security Error');
      }

      // 5. Secure compilation and evaluation
      // eslint-disable-next-line no-new-func
      const evalFunc = new Function('helpers', `return (${formatted});`);
      const val = evalFunc(helpers);

      if (val === undefined || isNaN(val) || !isFinite(val)) {
        return 'Error';
      }

      // Format decimal points (max 10 decimal digits to avoid floating point noise)
      let formattedResult = Number(val.toFixed(10)).toString();

      // If result is very large/small, use scientific notation
      if (Math.abs(val) > 1e12 || (Math.abs(val) < 1e-7 && val !== 0)) {
        formattedResult = val.toExponential(6);
      }

      return formattedResult;
    } catch (e) {
      return 'Error';
    }
  };

  const handlePress = (value: string) => {
    // If evaluated and we press a number/scientific key, start fresh
    let currentExpr = expression;
    if (isEvaluated) {
      if (/^[0-9πe.]$/.test(value) || /^(sin|cos|tan|log|ln|√)\($/.test(value)) {
        currentExpr = '';
      } else if (/^[+\-×÷^]$/.test(value)) {
        // Continue from result: replace expression with result
        currentExpr = result;
      }
      setIsEvaluated(false);
    }

    switch (value) {
      case 'AC':
        setExpression('');
        setResult('');
        setIsEvaluated(false);
        break;

      case 'C':
        // Delete last character
        if (currentExpr.length > 0) {
          // If we are deleting a function like "sin(", delete the whole function label
          if (currentExpr.endsWith('sin(') || currentExpr.endsWith('cos(') || currentExpr.endsWith('tan(') || currentExpr.endsWith('log(')) {
            setExpression(currentExpr.slice(0, -4));
          } else if (currentExpr.endsWith('ln(') || currentExpr.endsWith('√(')) {
            setExpression(currentExpr.slice(0, -3));
          } else {
            setExpression(currentExpr.slice(0, -1));
          }
        }
        break;

      case '=':
        if (currentExpr) {
          const finalResult = calculate(currentExpr);
          if (finalResult !== 'Error' && finalResult !== '') {
            setResult(finalResult);
            addHistoryItem(currentExpr, finalResult);
            setIsEvaluated(true);
          } else {
            setResult('Error');
          }
        }
        break;

      case '+/-':
        if (currentExpr === '') break;
        if (currentExpr.startsWith('-(') && currentExpr.endsWith(')')) {
          setExpression(currentExpr.slice(2, -1));
        } else {
          setExpression(`-(${currentExpr})`);
        }
        break;

      case '%':
        if (currentExpr === '') break;
        if (/[0-9)]$/.test(currentExpr)) {
          setExpression(currentExpr + '÷100');
        }
        break;

      case '()': {
        const openCount = (currentExpr.match(/\(/g) || []).length;
        const closeCount = (currentExpr.match(/\)/g) || []).length;
        const lastChar = currentExpr.slice(-1);
        if (currentExpr === '' || /^[+\-×÷(^]$/.test(lastChar)) {
          setExpression(currentExpr + '(');
        } else if (openCount > closeCount && /^[0-9eπ)]$/.test(lastChar)) {
          setExpression(currentExpr + ')');
        } else {
          setExpression(currentExpr + '×(');
        }
        break;
      }

      default: {
        const lastSymbol = currentExpr.slice(-1);

        // Avoid double operators (e.g. ++, +×, etc.)
        if (/^[+×÷^]$/.test(value) && /^[+×÷^−\-]$/.test(lastSymbol)) {
          setExpression(currentExpr.slice(0, -1) + value);
        } else if (value === '.' && lastSymbol === '.') {
          // Avoid double decimals
          break;
        } else {
          setExpression(currentExpr + value);
        }
        break;
      }
    }
  };

  const loadFromHistory = (eq: string) => {
    setExpression(eq);
    setResult('');
    setIsEvaluated(false);
  };

  return {
    expression,
    result,
    isRadians,
    isScientific,
    isEvaluated,
    setIsRadians,
    setIsScientific,
    handlePress,
    calculate,
    loadFromHistory,
  };
}
