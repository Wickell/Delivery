import { useTypedNavigation } from "@/hooks/useTypedNavigation"
import { IProduct } from "@/types/product.interface"
import { getMediaSource } from "@/utils/getMediaSource"
import { FC } from "react"
import { Image, Pressable, StyleSheet, View } from "react-native"
import ProductInfo from "./ProductInfo"

interface IProductItem {
  product: IProduct
}

const ProductItem: FC<IProductItem> = ({ product }) => {
  const { navigate } = useTypedNavigation()

  return (
    <View style={styles.container}>
      <Pressable
        onPress={() => navigate('Product', { slug: product.slug })}
        style={styles.pressable}
      >
        <Image
          source={getMediaSource(product.image)}
          width={130}
          height={130}
          style={styles.image}
        />
      </Pressable>
      <ProductInfo product={product} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    flexDirection: 'column',
    marginBottom: 14, // bottom margin
  },
  pressable: {
    backgroundColor: '#F3F4F6', // Tailwind gray-100
    borderRadius: 16,
    position: 'relative',
    overflow: 'hidden',
    padding: 20,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: 130,
    height: 130,
  },
})

export default ProductItem
