import { FC } from 'react'
import { Image, View, StyleSheet, Text } from 'react-native'

import Layout from '../../ui/layout/Layout'
import Heading from '../../ui/Heading'
import Button from '../../ui/button/Button'

import { useAuth } from '../../../hooks/useAuth'

import { AuthService } from '../../../services/auth/auth.service'

import { useProfile } from './useProfile'
import { API_URL } from '../../../config/api.config'

const Profile: FC = () => {
  const { setUser } = useAuth()
  const { profile } = useProfile()

  const avatarUri = profile?.avatarPath
    ? profile.avatarPath.startsWith('http')
      ? profile.avatarPath
      : `${API_URL}${profile.avatarPath}`
    : undefined

  return (
    <Layout>
      <Heading isCenter>Профиль</Heading>

      <View style={styles.avatarContainer}>
        {avatarUri ? (
          <Image
            source={{ uri: avatarUri }}
            style={styles.avatar}
          />
        ) : (
          <Text>Фото отсутствует</Text>
        )}
      </View>

      <Button
        onPress={() => AuthService.logout().then(() => setUser(null))}
        style={styles.logoutButton}>
        Выйти
      </Button>
    </Layout>
  )
}

const styles = StyleSheet.create({
  avatarContainer: {
    marginVertical: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: 160, // эквивалент w-40
    height: 160, // эквивалент h-40
    borderRadius: 80, // для круглой аватарки
  },
  logoutButton: {
    marginTop: 20,
    backgroundColor: '#47AA52',
    borderRadius: 8,
    paddingVertical: 12,
    borderWidth: 0,
  },
})

export default Profile
