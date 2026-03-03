import { AntDesign } from '@expo/vector-icons'
import { FC } from 'react'
import { Pressable, Text, View, StyleSheet } from 'react-native'

import { useActions } from '@/hooks/useActions'
import { useCart } from '@/hooks/useCart'
import { ICartItem } from '@/types/cart.interface'

interface ICartActions {
    item: ICartItem
}

const CartActions: FC<ICartActions> = ({ item }) => {
    const { changeQuantity } = useActions()

    const { items } = useCart()

    const quantity = items.find(cartItem => cartItem.id === item.id)?.quantity

    return (
        <View style={styles.container}>
            <Pressable
                onPress={() => changeQuantity({ id: item.id, type: 'minus' })}
                disabled={quantity === 1}
                style={styles.button}
            >
                <AntDesign name='minus' size={18} />
            </Pressable>
            <Text style={styles.quantity}>{quantity}</Text>
            <Pressable
                onPress={() => changeQuantity({ id: item.id, type: 'plus' })}
                style={styles.button}
            >
                <AntDesign name='plus' size={18} />
            </Pressable>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        marginTop: 16,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    button: {
        padding: 8,
        backgroundColor: '#f1f1f1',
        borderRadius: 6,
    },
    quantity: {
        fontSize: 18,
        fontWeight: '600',
    },
})

export default CartActions
