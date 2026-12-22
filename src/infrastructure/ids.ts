const ID_BYTES = 8

/**
 * An identifier no other sheet of this device carries: sixteen hexadecimal
 * digits drawn by the browser. `crypto.randomUUID` is left aside, it only
 * exists on a secure origin and a phone opens the dev server by its address.
 */
export const newId = (): string =>
  Array.from(crypto.getRandomValues(new Uint8Array(ID_BYTES)), (byte) =>
    byte.toString(16).padStart(2, '0')
  ).join('')
