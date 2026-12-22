/**
 * Supported RFC 9562 and legacy UUID versions.
 */
export type UUIDVersion = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8

/**
 * A UUID supplied as a string or byte sequence.
 */
export type UUIDInput = string | Uint8Array
