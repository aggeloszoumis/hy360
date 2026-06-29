/**
 * removes specified fields from an object.
 * throws if any field doesn't exist.
 */
function omit<T extends object>(obj: T, allowedFields: (keyof T | string)[]) {
  for (const af of allowedFields) {
    if (!(af in obj))
      throw new Error(
        `[truncateObject.omit] Field ${String(af)} is not in object`,
      );
  }

  return Object.fromEntries(
    Object.entries(obj).filter(
      ([key]) => !allowedFields.includes(key as keyof T),
    ),
  );
}

/**
 * picks only the specified fields from an object.
 * throws if any field doesn't exist.
 */
export function pick<T extends object, K extends keyof T>(
  obj: T,
  fields: K[],
): Pick<T, K> {
  for (const f of fields) {
    if (!(f in obj))
      throw new Error(
        `[truncateObject.pick] Field ${String(f)} is not in object`,
      );
  }
  return Object.fromEntries(
    Object.entries(obj).filter(([key]) => fields.includes(key as K)),
  ) as Pick<T, K>;
}

export default {
  omit,
  pick,
};
