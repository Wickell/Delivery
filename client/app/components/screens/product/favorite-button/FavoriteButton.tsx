import { MaterialCommunityIcons } from '@expo/vector-icons'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { FC } from 'react'
import Toast from 'react-native-toast-message'

import { UserService } from '@/services/user.service'

import { useProfile } from '../../profile/useProfile'
import ProductButton from '../ProductButton'
import { errorCatch } from '@/services/api/error.api'

interface IFavoriteButton {
	// Убедитесь, что productId всегда корректно передается в компонент
	productId: string
}

const FavoriteButton: FC<IFavoriteButton> = ({ productId }) => {
	const { profile } = useProfile()

	const queryClient = useQueryClient()

	const { mutate } = useMutation({
		// Рекомендуется делать ключ мутации более специфичным, если это возможно
		mutationKey: ['toggle favorite', productId],
		mutationFn: () => {
			console.log(`[FavoriteButton] Вызов mutationFn для productId: ${productId}`)
			return UserService.toggleFavorite(productId)
		},

		onSuccess() {
			console.log(
				`[FavoriteButton] onSuccess для productId: ${productId}. Инвалидация 'get profile'.`
			)
			queryClient.invalidateQueries({ queryKey: ['get profile'] })
		},
		onError: (error: any) => {
			console.error(`[FavoriteButton] onError для productId: ${productId}`, error)
			const errorMessage = errorCatch(error) // Используем вашу утилиту errorCatch
			Toast.show({
				type: 'error',
				text1: 'Ошибка',
				text2: errorMessage || 'Не удалось изменить статус избранного.'
			})
		}
	})

	if (!profile) return null
	if (!profile) {
		// console.log('[FavoriteButton] Profile data is not yet available for productId:', productId);
		return null
	}

	// Этот лог покажет, какие именно данные используются для определения isExists
	console.log(
		`[FavoriteButton] РЕНДЕРИНГ для productId: ${productId}. Текущие favorites в profile:`,
		JSON.stringify(profile.favorites.map(fav => fav.id)) // Логируем только ID для краткости
	)
	const isExists = profile.favorites.some(
		favorite => favorite.id === productId
	)

	return (
		<ProductButton
			onPress={() => {
				console.log(`[FavoriteButton] Нажата кнопка для productId: ${productId}`)
				if (profile) { // Дополнительная проверка, что профиль есть перед мутацией
					mutate()
				} else {
					console.warn('[FavoriteButton] Профиль не загружен, мутация не вызвана.')
					Toast.show({
						type: 'info',
						text1: 'Пожалуйста, подождите',
						text2: 'Данные профиля еще загружаются.'
					})
				}
			}}
		>
			{isExists ? (
				<MaterialCommunityIcons
					name='heart'
					size={22}
					color='#DC3F41'
				/>
			) : (
				<MaterialCommunityIcons
					name='heart-outline'
					size={22}
					color='#555'
				/>
			)}
		</ProductButton>
	)
}

export default FavoriteButton
