import cn from 'clsx'
import { FC, PropsWithChildren } from 'react'
import { StyleSheet, Text, TextStyle } from 'react-native'

interface IHeading {
	isCenter?: boolean
	className?: string
}

const Heading: FC<PropsWithChildren<IHeading>> = ({ children,	isCenter = false,	className}) => {
  const textStyle = [
    styles.text,
    isCenter && styles.center,
  ]

  return ( 
    <Text style={textStyle}>{children}</Text>
  )
}

const styles = StyleSheet.create({
    text: {
      color: 'black',
      fontWeight: '500',
      fontSize: 20, // аналог text-xl
    } as TextStyle,
    center: {
      textAlign: 'center', // выравнивание по центру
    } as TextStyle,
  })

export default Heading
