import { filterOption } from '@/types/filter'

export default function extractLabelValuePairs<T extends Record<string, any>>(
  data: T[],
  valueKey: keyof T = 'name',
  key: keyof T = 'name'
): filterOption[] {
  return data.map(
    (item) =>
      ({
        label: typeof item[key] === 'number' ? String(item[key]) : item[key],
        value:
          typeof item[valueKey] === 'number'
            ? String(item[valueKey])
            : item[valueKey],
      }) as unknown as filterOption
  )
}
