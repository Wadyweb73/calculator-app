import { Ionicons } from "@expo/vector-icons";
import { Tabs } from 'expo-router';
import React from 'react';
import { StyleSheet } from 'react-native';

const Layout = () => {
	return (
		<Tabs>
			<Tabs.Screen 
				name='index' 
				options={{ 
					title: "Home",
					headerShown: false,
					tabBarIcon: ({color, size}) => <Ionicons name='home' color={color} size={size} />
				}}
			/>
			<Tabs.Screen
				name='history'
				options={{
					title: 'History',
					headerShown: false,
					tabBarIcon: ({color, size}) => <Ionicons name='timer' color={color} size={size} />
				}}
			/>
		</Tabs>
	);
}

const styles = StyleSheet.create({})

export default Layout;
