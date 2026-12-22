/**
 * Converts 16 bytes at an offset into a canonical UUID string.
 * @param uuid The byte sequence to convert.
 * @param offset The first byte of the UUID.
 * @returns The UUID string, or undefined when the byte sequence is too short.
 */
export function unparse(uuid: Uint8Array, offset = 0): string | undefined {
  if (offset < 0 || offset + 16 > uuid.length) {
    return undefined
  }

  const hex = Array.from({ length: 256 }, (_, index) =>
    (index + 0x100).toString(16).slice(1),
  )

  const byte = (index: number): string => hex[uuid[offset + index]]

  return [
    `${byte(0)}${byte(1)}${byte(2)}${byte(3)}`,
    `${byte(4)}${byte(5)}`,
    `${byte(6)}${byte(7)}`,
    `${byte(8)}${byte(9)}`,
    `${byte(10)}${byte(11)}${byte(12)}${byte(13)}${byte(14)}${byte(15)}`,
  ].join('-')
}
