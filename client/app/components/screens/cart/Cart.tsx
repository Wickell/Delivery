import { FC } from 'react'
import { Text, View, StyleSheet } from 'react-native'

import Heading from '@/components/ui/Heading'
import Button from '@/components/ui/button/Button'

import { useCart } from '@/hooks/useCart'

import { convertPrice } from '@/utils/convertPrice'
import Layout from '@/components/ui/layout/Layout'
import CartItem from './card-item/CartItem'
import { useCheckout } from './useCheckout'

const Cart: FC = () => {
	const { items, total } = useCart()
	const { onCheckout } = useCheckout()

	return (
		<>
			<Layout>
				<Heading>Корзина</Heading>

				{items.length ? (
					items.map(item => <CartItem key={item.id} item={item} />)
				) : (
					<Text style={styles.noProductText}>Product not found</Text>
				)}
			</Layout>

			{items.length ? (
				<View style={styles.totalContainer}>
					<Text style={styles.totalText}>
						Итого: {convertPrice(total)}
					</Text>
					<Button onPress={() => onCheckout()}>Оформить заказ</Button>
				</View>
			) : null}
		</>
	)
}

const styles = StyleSheet.create({
	totalContainer: {
		position: 'absolute',
		bottom: 30,
		width: '90%',
		marginLeft: '5%',
	},
	totalText: {
		fontWeight: '700',
		fontSize: 20,
	},
	noProductText: {
		marginTop: 10,
		fontSize: 16,
		color: '#666',
	},
})

export default Cart
