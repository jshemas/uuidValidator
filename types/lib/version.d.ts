import type { UUIDVersion } from './types';
/**
 * The UUID version extracted from a UUID string.
 */
export type DetectedUUIDVersion = UUIDVersion | 0;
/**
 * Extracts a UUID version or detects a nil or maximum UUID.
 * @param uuid The UUID string to inspect.
 * @returns The detected version, zero for nil or maximum UUIDs, or undefined for invalid input.
 */
export declare function extractVersion(uuid: string): DetectedUUIDVersion | undefined;
