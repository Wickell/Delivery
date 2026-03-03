import { FC } from 'react'
import { Image, Pressable, Text, View, StyleSheet } from 'react-native'

import { useTypedNavigation } from '@/hooks/useTypedNavigation'
import { convertPrice } from '@/utils/convertPrice'
import { getMediaSource } from '@/utils/getMediaSource'

import CartIActions from './CartActions'
import { ICartItem } from '@/types/cart.interface'

interface ICartItemProps {
    item: ICartItem
}

const CartItem: FC<ICartItemProps> = ({ item }) => {
    const { navigate } = useTypedNavigation()

    return (
        <View style={styles.container}>
            <Pressable
                onPress={() => navigate('Product', { slug: item.product.slug })}
                style={styles.imageContainer}
            >
                <Image
                    source={getMediaSource(item.product.image)}
                    style={styles.image}
                />
            </Pressable>

            <View style={styles.textContainer}>
                <Text style={styles.productName}>{item.product.name}</Text>
                <Text style={styles.productPrice}>{convertPrice(item.price)}</Text>
                <CartIActions item={item} />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        marginTop: 20,
    },
    imageContainer: {
        backgroundColor: '#f0f0f0',
        borderRadius: 10,
        overflow: 'hidden',
        paddingVertical: 10,
        paddingHorizontal: 10,
        alignItems: 'center',
        width: 100,
        justifyContent: 'center',
    },
    image: {
        width: 80,
        height: 80,
    },
    textContainer: {
        marginLeft: 20,
        marginTop: 10,
    },
    productName: {
        fontWeight: '600',
        fontSize: 18,
    },
    productPrice: {
        marginTop: 5,
        fontSize: 16,
        color: '#555',
    },
})

export default CartItem
