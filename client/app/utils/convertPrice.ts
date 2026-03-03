export const convertPrice = (price?: number): string => {
  if (price === undefined || price === null) return ''
  return price.toLocaleString('ru-RU', {
    style: 'currency',
    currency: 'KZT',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  })
}
