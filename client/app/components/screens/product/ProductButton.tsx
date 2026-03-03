import { Feather } from '@expo/vector-icons'
import cn from 'clsx'
import { FC, PropsWithChildren } from 'react'
import { Pressable, PressableProps, View, StyleSheet } from 'react-native'

import { TypeFeatherIconNames } from '@/types/icon.interface'

interface IProductButton extends PressableProps {
    icon?: TypeFeatherIconNames
    iconSize?: number
    color?: string
    className?: string
}

const ProductButton: FC<PropsWithChildren<IProductButton>> = ({
    children,
    icon,
    iconSize = 24,
    color = '#374151', // Default color (dark gray)
    className,
    ...rest
}) => {
    return (
        <Pressable {...rest} style={styles.pressable}>
            <View
                style={[styles.button, className ? {} : null]}
            >
                {children ? (
                    children
                ) : (
                    <Feather name={icon} size={iconSize} color={color} />
                )}
            </View>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    pressable: {
        // No specific styles here but can be added if needed
    },
    button: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#E5E7EB', // Light gray background
        padding: 12,
        borderRadius: 50,
    },
})

export default ProductButton
