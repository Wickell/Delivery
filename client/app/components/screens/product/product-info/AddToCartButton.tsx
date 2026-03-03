import { FC } from 'react'
import { StyleSheet, Text } from 'react-native'

import Button from '@/components/ui/button/Button'

import { useActions } from '@/hooks/useActions'
import { useCart } from '@/hooks/useCart'

import { IProduct } from '@/types/product.interface'

interface IAddToCartButton {
	product: IProduct
}

const AddToCartButton: FC<IAddToCartButton> = ({ product }) => {
	const { addToCart, removeFromCart } = useActions()
	const { items } = useCart()

	const currentElement = items.find(
		cartItem => cartItem.product.id === product.id
	)

	return (
		<Button
			onPress={() =>
				currentElement
					? removeFromCart({ id: currentElement.id })
					: addToCart({
							product,
							quantity: 1,
							price: product.price
						})
			}
			style={[
				styles.button,
				currentElement ? styles.removeButton : styles.addButton
			]}
		>
			<Text style={styles.buttonText}>
				{currentElement ? 'Убрать из корзины' : 'Добавить в корзину'}
			</Text>
		</Button>
	)
}

const styles = StyleSheet.create({
	button: {
		width: '100%',
		paddingVertical: 12,
		marginTop: 15,
		borderRadius: 8,
		alignItems: 'center',
		justifyContent: 'center',
	},

	addButton: {
		backgroundColor: '#47AA52',
	},

	removeButton: {
		backgroundColor: '#DC3F41',
	},

	buttonText: {
		color: 'white',
		fontSize: 16,
		fontWeight: 'bold',
	}
})

export default AddToCartButton
