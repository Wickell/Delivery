import { Ionicons } from '@expo/vector-icons'
import { FC } from 'react'
import { Pressable, Text, View, StyleSheet } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'


import { useProfile } from '../profile/useProfile'
import { useTypedNavigation } from '@/hooks/useTypedNavigation'

const Header: FC = () => {
  const { navigate } = useTypedNavigation()

  const { profile } = useProfile()

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.greeting}>
          Привет, {profile?.name}!
        </Text>

        <Pressable onPress={() => navigate('Cart')} style={styles.cartButton}>
          <Ionicons name='cart' size={26} color='#374151' />
        </Pressable>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: 'white',
  },
  container: {
    marginTop: -18,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 0,
  },
  greeting: {
    fontWeight: '500',
    fontSize: 24,
    color: '#111827', // Tailwind gray-900
  },
  cartButton: {
    padding: 8,
  },
})

export default Header
