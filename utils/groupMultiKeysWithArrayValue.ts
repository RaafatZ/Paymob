import { MULTISELECT_NAMES_TO_FILTERS } from '@/constant/filterTypes'
import { filterOption } from '@/types/filter'

/**
 * Groups an array of objects by a specified key, transforms the key into its corresponding search parameter name, and collects the values linked to another key into arrays.
 *
 * @param targetKey - The key in the objects by which to group the data.
 * @param valueKey - The key in the objects whose values will be collected into arrays.
 * @param data - An array of objects to be grouped.
 * @returns A `Map` where the keys are the unique values of the `key` field, and the values are arrays of the `valueKey` values associated with each `key`.
 *
 * @example
 * const data = [
 *   { id: 12, label: "ORA", value: "ORA", type: "Developer" },
 *   { id: 30857, label: "Kingsway", value: "Kingsway", type: "Project" },
 *   { id: 23, label: "Loft", value: "Loft", type: "UnitType" },
 *   { id: 19, label: "New Heliopolis", value: "19", type: "Area" },
 *   { id: 16, label: "Offices", value: "Offices", type: "UnitType" },
 *   { id: 60, label: "ERG", value: "ERG", type: "Developer" },
 *   { id: 40, label: "Seashore", value: "Seashore", type: "Project" }
 * ];
 *
 * Here in this example we have a repeated types. We want to group the values of each type in an array so we send the first parameter to be key of 'type' and the second to be the key of 'value' and the third is the data array
 *
 * const result = groupMultiKeysWithArrayValue("type", "value", data);
 *
 *
 * Output:
 * new Map([
 *   ["developer_name", [id: 1, label: 'xxx', value: '3', type: 'developer']],
 *   ["project_name", [id: 1, label: 'aaa', value: '4', type: 'project']],
 *   ["type_name", [id: 1, label: 'mmmm', value: '5', type: 'unitType']],
 *   ["district_id", [{id: 1, label: 'Mostakbal City', value: '6', type: 'Area'},{id:2,...}]]
 * ]);
 */

function groupMultiKeysWithArrayValue(
  targetKey: keyof filterOption,
  data: filterOption[]
) {
  const result = new Map()

  data.forEach((item) => {
    const key = item[targetKey]
    if (key === undefined) return
    const transformedKey = MULTISELECT_NAMES_TO_FILTERS[key]

    if (result.has(transformedKey)) {
      result.get(transformedKey).push(item)
    } else {
      result.set(transformedKey, [item])
    }
  })

  return Object.fromEntries(result) // Convert Map to a plain object
}

export default groupMultiKeysWithArrayValue
