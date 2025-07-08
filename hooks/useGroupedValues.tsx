import { useMemo } from 'react'

interface Item {
  [key: string]: any
}

type GroupedValues<T> = { [key: string]: T[] }

const useGroupedValues = <T extends Item>(
  values: T[],
  key: keyof T = 'type'
): GroupedValues<T> => {
  return useMemo(() => {
    return values.reduce((acc: GroupedValues<T>, item: T) => {
      const groupKey = String(item[key])
      if (!acc[groupKey]) {
        acc[groupKey] = []
      }
      acc[groupKey].push(item)
      return acc
    }, {})
  }, [values, key])
}

const useFlattenedValues = <T extends Item>(
  groupedValues: GroupedValues<T>
): T[] => {
  return useMemo(() => {
    return Object.values(groupedValues).flat()
  }, [groupedValues])
}

export { useGroupedValues, useFlattenedValues }
