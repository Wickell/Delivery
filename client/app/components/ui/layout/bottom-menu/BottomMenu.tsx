import { FC } from "react";
import { StyleSheet, Text, View } from "react-native";
import { TypeNavigate } from "./menu.interface";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { menuItems } from "./menu.data";
import MenuItem from "./MenuItem";

interface IBottomMenu {
    nav: TypeNavigate
    currentRoute?: string
}

const BottomMenu: FC<IBottomMenu> = props => {
    const { bottom } = useSafeAreaInsets()

    return (
        <View style={[styles.container, { paddingBottom: bottom + 20 }]}>
            {menuItems.map(item => (
                <MenuItem key={item.path} item={item} {...props} />
            ))}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        paddingTop: 20,  // Эквивалент pt-5
        paddingHorizontal: 5,  // Эквивалент px-2
        flexDirection: 'row',  // Эквивалент flex-row
        justifyContent: 'space-between',  // Эквивалент justify-between
        alignItems: 'center',  // Эквивалент items-center
        width: '100%',  // Эквивалент w-full
        borderTopWidth: 1,  // Эквивалент border-t
        borderTopColor: '#bbbbbb',  // Эквивалент border-t-[#bbbbbb]
        backgroundColor: 'white',  // Эквивалент bg-white
    }
});

export default BottomMenu