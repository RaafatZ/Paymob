import { Language } from '@/types/language'

export function formatNumberWithLocale(
  value: number | string,
  lng: Language = 'en'
): string {
  if (value === null || value === undefined || value === '') {
    return ''
  }

  const numberValue = Number(value)
  if (isNaN(numberValue)) {
    return value.toString()
  }

  // Determine locale dynamically
  const locale = lng === 'ar' ? 'ar-EG' : 'en-US'

  return numberValue.toLocaleString(locale, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })
}

export function formatNumberWithCommas(
  value: number,
  lng: Language = 'en'
): string {
  const locale = lng === 'ar' ? 'ar-EG' : 'en-US'
  return value.toLocaleString(locale)
}

export function parseFormattedNumber(value: string): number {
  return parseFloat(value.replace(/,/g, '')) || 0
}
