import createHomeStyles from '@/assets/styles/home.styles';
import React from 'react';
import { Text, TextInput, View } from 'react-native';

type Results = {
  resultValue: string;
}

const ResultInput = ({ resultValue } : Results) => {
  const styles = createHomeStyles();

  return (
    <View style={styles.resultValueInputContainer}>
        <Text style={styles.numberInput}>{ resultValue }</Text>
    </View>
  );
}

export default ResultInput;
 