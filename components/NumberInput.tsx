import createHomeStyles from '@/assets/styles/home.styles';
import React from 'react';
import { TextInput, View } from 'react-native';

type props = {
	value: string;
}

const NumberInput = ( props: props ) => {
	const styles = createHomeStyles();

	return (
		<View style={styles.numberInputContainer}>
			<TextInput style={styles.numberInput} value={props.value} />
		</View>
	);
}

export default NumberInput;
