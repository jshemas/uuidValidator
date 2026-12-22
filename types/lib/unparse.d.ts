/**
 * Converts 16 bytes at an offset into a canonical UUID string.
 * @param uuid The byte sequence to convert.
 * @param offset The first byte of the UUID.
 * @returns The UUID string, or undefined when the byte sequence is too short.
 */
export declare function unparse(uuid: Uint8Array, offset?: number): string | undefined;
