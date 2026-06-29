import crypto from "crypto";

/**
 * generates a unique id with the given prefix.
 * format: {variant}_{random_hex}, truncated to 20 chars for db varchar(20).
 */
export default function generateID(variant: string) {
  return `${variant}_${crypto.randomBytes(8).toString("hex")}`.slice(0, 20);
}
