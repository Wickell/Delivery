import { FC } from "react";
import { Image, Text, View, StyleSheet } from "react-native";
import { useProduct } from "./useProduct";
import Loader from "@/components/ui/Loader";
import Layout from "@/components/ui/layout/Layout";
import { getMediaSource } from "@/utils/getMediaSource";
import ProductHeader from "./ProductHeader";
import ProductInfo from "./product-info/ProductInfo";
import AddToCartButton from "./product-info/AddToCartButton";

const Product: FC = () => {
    const { isLoading, product } = useProduct();

    if (isLoading) return <Loader />;
    if (!product) return null;

    return (
        <Layout>
            <ProductHeader product={product}/>
            <View style={styles.container}>
                <Image
                    source={getMediaSource(product.image)}
                    style={styles.image}
                />

            </View>
            <ProductInfo product={product}/>
            <AddToCartButton product={ product } />
        </Layout>
    );
};

const styles = StyleSheet.create({
    container: {
        marginTop: 20,
        alignItems: "center", // Center align items horizontally
        paddingHorizontal: 16, // Add some horizontal padding
    },
    image: {
        width: 260,
        height: 260,
        borderRadius: 10, // Optional: round the image corners
        marginBottom: 16, // Add space below the image
    },
});

export default Product;
