import { FC } from 'react'
import { Text, View, StyleSheet } from 'react-native'

import { convertPrice } from '@/utils/convertPrice'
import { IProductComponent } from '../product-page.interface'

const ProductInfo: FC<IProductComponent> = ({ product }) => {
	return (
		<View style={styles.container}>
			<Text style={styles.productName}>{product.name}</Text>
			<Text style={styles.productDescription}>{product.description}</Text>
			<Text style={styles.productPrice}>
				{convertPrice(product.price)}
			</Text>
		</View>
	)
}

const styles = StyleSheet.create({
	container: {
		marginTop: 28,
	},
	productName: {
		fontWeight: 'bold',
		fontSize: 24,
	},
	productDescription: {
		marginTop: 8,
		fontSize: 16,
		opacity: 0.7,
	},
	productPrice: {
		marginTop: 24,
		fontSize: 30,
		fontWeight: '600',
		color: '#47AA52',
	},
})

export default ProductInfo
