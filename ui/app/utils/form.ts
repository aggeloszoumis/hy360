// type-safe form data extraction utilities

type FieldType = "string" | "number" | "date";

type FieldValue<T extends FieldType> = T extends "number" ? number : string;

type ExtractedFields<T extends Record<string, FieldType>> = {
  [K in keyof T]: FieldValue<T[K]>;
};

/**
 * extracts typed fields from formdata based on a schema.
 * numbers are parsed, strings are returned as-is or empty string.
 */
export function extractFormFields<T extends Record<string, FieldType>>(
  formData: FormData,
  schema: T,
): ExtractedFields<T> {
  const result: Record<string, string | number> = {};

  for (const [key, type] of Object.entries(schema)) {
    const value = formData.get(key);
    if (type === "number") {
      result[key] = value ? parseFloat(value as string) : 0;
    } else {
      result[key] = (value as string) || "";
    }
  }

  return result as ExtractedFields<T>;
}

/**
 * gets all values for a field name.
 * used for array fields like children birthdates.
 */
export function extractFormArray(formData: FormData, name: string): string[] {
  return formData.getAll(name) as string[];
}
