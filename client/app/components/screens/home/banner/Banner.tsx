import { useTypedNavigation } from '@/hooks/useTypedNavigation'
import { FC } from 'react'
import { Image, Pressable, Text, View, StyleSheet } from 'react-native'


const Banner: FC = () => {
  const { navigate } = useTypedNavigation()

  return (
    <View style={styles.banner}>
      <View style={styles.textContainer}>
        <Text style={styles.heading}>
        Быстрая доставка - вкусный выбор каждый раз!
        </Text>

        <Pressable
          onPress={() => navigate('Explorer')}
          style={styles.button}
        >
          <Text style={styles.buttonText}>
            Заказать
          </Text>
        </Pressable>
      </View>

      <View style={styles.imageContainer}>
        <Image
          source={require('assets/images/banner.png')}
          style={styles.image}
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  banner: {
    width: '100%',
    backgroundColor: '#47AA52',
    paddingHorizontal: 32,
    paddingVertical: 24,
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    position: 'relative',
  },

  textContainer: {
    flex: 1,
  },

  heading: {
    fontWeight: '600',
    color: 'white',
    fontSize: 20,
    lineHeight: 28,
  },

  button: {
    backgroundColor: 'black',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 50,
    marginTop: 20,
    width: 128,
    alignItems: 'center',
    justifyContent: 'center',
  },

  buttonText: {
    color: 'white',
    fontWeight: '500',
    fontSize: 16,
  },

  imageContainer: {
    position: 'absolute',
    bottom: 0,
    right: 16,
  },

  image: {
    width: 112,
    height: 112,
  },
})

export default Banner
