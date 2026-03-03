import { FC, PropsWithChildren } from "react";
import { Pressable, StyleSheet, Text } from "react-native";
import cn from "clsx";
import { IButton } from "./button.interface";

const Button: FC<PropsWithChildren<IButton>> = ({ children, className, ...rest }) => {
    return  (
    <Pressable style={[styles.button]}
    {...rest}
    >
        <Text style={styles.text}>
            {children}
        </Text>
    </Pressable>
    )
}

const styles = StyleSheet.create({
    button: {
      alignSelf: 'center',
      marginTop: 14,  // Эквивалент mt-3.5
      backgroundColor: '#47AA52',
      width: '100%',  // Эквивалент w-full
      paddingVertical: 12,  // Эквивалент py-3
      fontWeight: '300',  // Эквивалент font-light
      borderRadius: 8,  // Эквивалент rounded-lg
    },
    text: {
      color: 'white',  // Эквивалент text-white
      textAlign: 'center',  // Эквивалент text-center
      fontWeight: '500',  // Эквивалент font-medium
      fontSize: 18,  // Эквивалент text-lg
    },
});

export default Button