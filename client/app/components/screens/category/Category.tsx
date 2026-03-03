import { FC } from 'react'
import { Text } from 'react-native'

import Loader from '@/components/ui/Loader'

import { useCategory } from './useCategory'
import Layout from '@/components/ui/layout/Layout'
import Catalog from '@/components/ui/catalog/Catalog'

const Category: FC = () => {
	const { category, products, isLoading } = useCategory()

	if (isLoading) return <Loader />

	return (
		<Layout>
			{category ? (
                <Catalog title={category.name} products={ products || []} />
			) : (
				<Text>Категории не найдена</Text>
			)}
		</Layout>
	)
}

export default Category
