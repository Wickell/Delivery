import Toast from "react-native-toast-message"
import { errorCatch } from "./error.api"
import instance from "./interceptors.api"

export const request = async <T>(options: any): Promise<T> => {
    try {

        const response = await instance(options);


        if (response && response.status === 200) {
            return response.data;  
        } else {
            // Эта ветка маловероятна, если axios не настроен принимать не-2xx статусы как успешные.
            // Обычно axios выбрасывает ошибку для не-2xx статусов, которая будет поймана в catch.
            console.error('[request.api.ts] Неожиданный успешный ответ с не-200 статусом:', response?.status);
            throw new Error(`Сервер вернул неожиданный статус: ${response?.status}`);
        }
    } catch (error: any) {
        if (error.response) { // Ошибка от сервера (например, 4xx, 5xx)
            console.error('[request.api.ts] Ошибка от сервера. Статус:', error.response.status);
            console.error('[request.api.ts] Данные ответа сервера:', error.response.data);
            // Можно добавить Toast здесь как запасной вариант, но лучше обрабатывать в useMutation
            // Toast.show({ type: 'error', text1: `Ошибка сервера: ${error.response.status}`, text2: errorCatch(error) });
        } else if (error.request) { // Запрос был сделан, но ответ не получен (сетевая ошибка)
            console.error('[request.api.ts] Ошибка сети (запрос сделан, но нет ответа):', error.request);
            // Toast.show({ type: 'error', text1: 'Ошибка сети', text2: 'Не удалось связаться с сервером.' });
        } else if (error.message) { // Другие ошибки (например, при настройке запроса)
            console.error('[request.api.ts] Ошибка при выполнении запроса:', error.message);
            // Toast.show({ type: 'error', text1: 'Ошибка запроса', text2: error.message });
        } else {
            console.error('[request.api.ts] Произошла неизвестная ошибка');
            // Toast.show({ type: 'error', text1: 'Неизвестная ошибка', text2: 'Произошла непредвиденная ошибка.' });
        }
        throw error;  // Ретранслируем ошибку для дальнейшей обработки
    }
};
