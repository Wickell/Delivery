import { FC } from 'react'
import { Text, View, StyleSheet } from 'react-native'

import { IProduct } from '@/types/product.interface'

import { convertPrice } from '@/utils/convertPrice'

interface IProductInfo {
	product: IProduct
}

const ProductInfo: FC<IProductInfo> = ({ product }) => {
	return (
		<View style={styles.container}>
			<Text style={styles.productName}>{product.name}</Text>
			<Text style={styles.category}>{product.category?.name}</Text>
			<Text style={styles.price}>
				{convertPrice(product.price)}
			</Text>
		</View>
	)
}

const styles = StyleSheet.create({
	container: {
		marginVertical: 12,
		paddingHorizontal: 16,
	},
	productName: {
		fontWeight: '600',
		fontSize: 16,
		color: '#111827', // Tailwind gray-900
	},
	category: {
		paddingVertical: 6,
		color: '#4B5563', // Tailwind gray-600
		fontSize: 14,
	},
	price: {
		marginTop: 8,
		fontWeight: '400',
		fontSize: 14,
		color: 'white',
		backgroundColor: '#47AA52',
		paddingVertical: 4,
		paddingHorizontal: 20,
		borderRadius: 9999, // Fully round
		textAlign: 'center',
		width: 105,
	},
})

export default ProductInfo
