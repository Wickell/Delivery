import { FC } from 'react'
import { Image, Pressable, Text, View, StyleSheet, ScrollView } from 'react-native'

import { useGetAllCategories } from './useGetAllCategories'
import { useTypedNavigation } from '@/hooks/useTypedNavigation'
import Loader from '@/components/ui/Loader'
import Heading from '@/components/ui/Heading'
import { getMediaSource } from '@/utils/getMediaSource'


const Categories: FC = () => {
  const { categories, isLoading } = useGetAllCategories()

  const { navigate } = useTypedNavigation()

  return isLoading ? (
    <Loader />
  ) : (
    <View style={styles.container}>
      <Heading>Категории</Heading>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoriesRow}
      >
        {categories?.map(category => (
          <Pressable
            onPress={() => navigate('Category', { slug: category.slug })}
            key={category.id}
            style={styles.categoryItem}
          >
            <Image
              source={getMediaSource(category.image)}
              style={styles.categoryImage}
            />
            <Text style={styles.categoryText}>{category.name}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    marginTop: 20,
    marginBottom: 16,
  },
  categoriesRow: {
    flexDirection: 'row', // Ensure row layout
    justifyContent: 'space-around', // Evenly distribute items
    paddingHorizontal: 16,
    marginTop: 10,
    minHeight: 80,
  },
  categoryItem: {
    borderRadius: 12,
    backgroundColor: '#f3f4f6', // gray-100
    padding: 16,
    marginHorizontal: 8,
    alignItems: 'center',
    minHeight: 60,
  },
  categoryImage: {
    width: 40,
    height: 32,
    marginBottom: 8,
    padding: 12,
    resizeMode: 'contain',
  },
  categoryText: {
    fontWeight: '500',
    fontSize: 14,
    textAlign: 'center',
  },
})

export default Categories
