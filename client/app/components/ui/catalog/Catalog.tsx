import { FC } from "react";
import { Text, View, StyleSheet } from "react-native";
import Heading from "../Heading";
import ProductItem from "./product-item/ProductItem";

import { ICatalog } from "./catalog.interface";

const Catalog: FC<ICatalog> = ({ title, products }) => {
    return (
        <View style={styles.container}>
            {title && <Heading>{title}</Heading>}

            {products?.length ? (
                <View style={styles.productsContainer}>
                    {products.map((product, index) => (
                        <ProductItem key={product.id ?? product.slug ?? index} product={product} />
                    ))}
                </View>
            ) : (
                <Text style={styles.noProductsText}>Продукты не найдены</Text>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 32, // mb-16 from tailwind
    },
    productsContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
        marginTop: 16, // mt-4 from tailwind
    },
    productItem: {
        marginBottom: 10, // spacing between items
    },
    productName: {
        fontSize: 16,
        fontWeight: "500",
    },
    noProductsText: {
        marginTop: 8, // mt-2 from tailwind
        fontSize: 16,
        color: "gray",
    },
});

export default Catalog;
