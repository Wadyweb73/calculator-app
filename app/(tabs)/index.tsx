import createHomeStyles from "@/assets/styles/home.styles";
import CalculatorKeyboard from "@/components/Keyboard";
import NumberInput from "@/components/NumberInput";
import ResultInput from "@/components/ResultContainer";
import { api } from "@/convex/_generated/api";
import { useMutation, useQuery } from "convex/react";
import { useState } from "react";
import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const styles = createHomeStyles();

  const [numberInputContent, setNumberInputContent] = useState('');
  const [calculationResult, setCalculationResult] = useState('');

  const calculations = useQuery(api.calculations.getCalculations);
  const addNewCalc   = useMutation(api.calculations.addCalculation);

  /* ================== HELPERS ================== */

  const degToRad = (deg: number) =>
    deg * Math.PI / 180;

  const normalize = (value: number, precision = 10) =>
    Number(value.toFixed(precision));

  const resolveSqrt = (token: string): number => {
    const value = Number(token.substring(1));
    if (value < 0) throw new Error('Erro');
    return normalize(Math.sqrt(value));
  };

  const resolveTrig = (token: string): number => {
    if (token === 'π') return Math.PI;

    if (token.startsWith('√')) {
      return resolveSqrt(token);
    }

    const fn = token.substring(0, 3);
    const value = Number(token.substring(3));

    switch (fn) {
      case 'sin':
        return normalize(Math.sin(degToRad(value)));
      case 'cos':
        return normalize(Math.cos(degToRad(value)));
      case 'tan':
        if (value % 180 === 90) throw new Error('Erro');
        return normalize(Math.tan(degToRad(value)));
      case 'log':
        return normalize(Math.log(value));
      default:
        return Number(token);
    }
  };

  /* ================== CALCULATION ================== */

  const calculationFunction = (): string => {
    try {
      const operators = ['*', '+', '-', '÷', '%'];
      const expression = numberInputContent;
      const tokens = expression.split(/\+|\-|\*|\÷|\%/);

      let finalResult = 0;

      for (let i = 0; i < expression.length; i++) {
        if (operators.includes(expression[i])) {
          let value1 = resolveTrig(tokens[0]);
          let value2 = resolveTrig(tokens[1]);

          switch (expression[i]) {
            case '+':
              finalResult = value1 + value2;
              break;
            case '-':
              finalResult = value1 - value2;
              break;
            case '*':
              finalResult = value1 * value2;
              break;
            case '÷':
              finalResult = value1 / value2;
              break;
            case '%':
              finalResult = value1 % value2;
              break;
          }

          finalResult = normalize(finalResult);
          tokens.splice(0, 2, `${finalResult}`);
        }
      }

      setCalculationResult(`${finalResult}`);
      return `${finalResult}`;
    } catch {
      setCalculationResult('Erro');
      return 'Erro';
    }
  };

  /* ================== KEYBOARD ================== */

  const handleKeyPress = async (key: string) => {
    if (key !== '=' && key !== 'C') {
      setNumberInputContent(prev => prev + key);
    } else {
      if (key === '=') {
        const result = calculationFunction();

        await addNewCalc({
          expression: numberInputContent,
          result
        });
      }

      if (key === 'C') {
        setNumberInputContent('');
        setCalculationResult('');
      }
    }
  };

  const handleBackspaceKeyPress = () => {
    if (numberInputContent.length === 0) return;

    setNumberInputContent(prev => prev.slice(0, -1));
    calculationFunction();
  };

  /* ================== UI ================== */

  return (
    <SafeAreaView>
      <ScrollView style={styles.homeScreenContainer}>
        <NumberInput value={numberInputContent} />
        <ResultInput resultValue={calculationResult} />
        <CalculatorKeyboard
          onKeyPress={handleKeyPress}
          onBackspacePress={handleBackspaceKeyPress}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
