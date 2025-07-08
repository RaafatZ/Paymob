/* eslint-disable @typescript-eslint/no-explicit-any */
export function formDataToObject(formData: FormData): Record<string, any> {
  const object: Record<string, any> = {}

  formData.forEach((value, key) => {
    // If the value is a File, keep it as is
    if (value instanceof File) {
      object[key] = value
    } else {
      // Handle regular fields (non-file inputs)
      if (Object.prototype.hasOwnProperty.call(object, key)) {
        if (!Array.isArray(object[key])) {
          object[key] = [object[key]]
        }
        object[key].push(value)
      } else {
        object[key] = value
      }
    }
  })

  return object
}
