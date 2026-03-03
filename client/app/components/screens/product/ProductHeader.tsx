import { FC } from "react";
import { View, StyleSheet } from "react-native";

import { IProductComponent } from "./product-page.interface";
import { useTypedNavigation } from "@/hooks/useTypedNavigation";
import ProductButton from "./ProductButton";
import FavoriteButton from "./favorite-button/FavoriteButton";

const ProductHeader: FC<IProductComponent> = ({ product }) => {
    const { goBack } = useTypedNavigation();

    return (
        <View style={styles.container}>
            <View style={styles.buttonsContainer}>
                <ProductButton
                    onPress={goBack}
                    icon="chevron-left"
                    iconSize={26}
                    color="#555"
                />
                <FavoriteButton productId={product.id} />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginTop: 16, // Add some space from top
    },
    buttonsContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center", // Align items vertically in the center
        paddingHorizontal: 16, // Add some horizontal padding
    },
});

export default ProductHeader;
