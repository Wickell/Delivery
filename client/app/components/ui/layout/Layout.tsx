import { FC, PropsWithChildren } from 'react'
import { ScrollView, View, StyleSheet } from 'react-native'

interface ILayout {
  style?: object
}

const Layout: FC<PropsWithChildren<ILayout>> = ({ children, style }) => {
  return (
    <View style={[styles.container, style]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {children}
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    marginTop: 48,
    paddingHorizontal: 16,
  },
  scrollContent: {
    paddingBottom: 20,
  },
})

export default Layout
