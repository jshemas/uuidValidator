import { MAX_UUID_PATTERN, NIL_UUID_PATTERN, UUID_PATTERN } from './regex'
import type { UUIDVersion } from './types'

/**
 * The UUID version extracted from a UUID string.
 */
export type DetectedUUIDVersion = UUIDVersion | 0

/**
 * Extracts a UUID version or detects a nil or maximum UUID.
 * @param uuid The UUID string to inspect.
 * @returns The detected version, zero for nil or maximum UUIDs, or undefined for invalid input.
 */
export function extractVersion(uuid: string): DetectedUUIDVersion | undefined {
  if (NIL_UUID_PATTERN.test(uuid) || MAX_UUID_PATTERN.test(uuid)) {
    return 0
  }

  if (!UUID_PATTERN.test(uuid)) {
    return undefined
  }

  const version = Number.parseInt(uuid.charAt(14), 16)
  return version as DetectedUUIDVersion
}
