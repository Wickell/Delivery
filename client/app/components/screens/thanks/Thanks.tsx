import { FontAwesome } from '@expo/vector-icons'
import { FC } from 'react'
import { Text, View, StyleSheet } from 'react-native'

const Thanks: FC = () => {
	return (
		<View style={styles.container}>
			<FontAwesome name='check-circle' size={100} color='#61ab2c' />
			<Text style={styles.text}>Спасибо за покупку</Text>
		</View>
	)
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		justifyContent: 'center',
		alignItems: 'center',
		// marginTop: 80, // Removed to center vertically
	},
	text: {
		fontWeight: 'bold',
		fontSize: 40, // Adjusted size for better readability
		marginTop: 16, // Space between the icon and text
	},
})

export default Thanks
