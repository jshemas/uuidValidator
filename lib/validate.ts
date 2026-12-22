import { MAX_UUID_PATTERN, NIL_UUID_PATTERN, UUID_PATTERN } from './regex'
import { extractVersion } from './version'
import { unparse } from './unparse'
import type { UUIDVersion } from './types'

/**
 * Validates a UUID string or byte sequence.
 * @param uuid The UUID to validate.
 * @param version An optional expected UUID version.
 * @returns True when the UUID is valid and matches the optional version.
 * @throws Invalid version provided when an explicit version is outside 1–8.
 */
export function validate(uuid: unknown, version?: UUIDVersion): boolean {
  let parsedUuid: string

  if (typeof uuid === 'string') {
    parsedUuid = uuid
  } else if (uuid instanceof Uint8Array) {
    parsedUuid = unparse(uuid) ?? ''
  } else {
    return false
  }

  parsedUuid = parsedUuid.toLowerCase()

  if (
    !NIL_UUID_PATTERN.test(parsedUuid)
    && !MAX_UUID_PATTERN.test(parsedUuid)
    && !UUID_PATTERN.test(parsedUuid)
  ) {
    return false
  }

  if (version !== undefined) {
    if (!Number.isInteger(version) || version < 1 || version > 8) {
      throw new Error('Invalid version provided.')
    }

    const extractedVersion = extractVersion(parsedUuid)
    if (extractedVersion !== version) {
      return false
    }
  }

  return true
}

/**
 * Validates a UUID as a version 1 UUID.
 * @param uuid The UUID to validate.
 * @returns True when the UUID is valid and has version 1.
 */
export function validateV1(uuid: unknown): boolean {
  return validate(uuid, 1)
}

/**
 * Validates a UUID as a version 2 UUID.
 * @param uuid The UUID to validate.
 * @returns True when the UUID is valid and has version 2.
 */
export function validateV2(uuid: unknown): boolean {
  return validate(uuid, 2)
}

/**
 * Validates a UUID as a version 3 UUID.
 * @param uuid The UUID to validate.
 * @returns True when the UUID is valid and has version 3.
 */
export function validateV3(uuid: unknown): boolean {
  return validate(uuid, 3)
}

/**
 * Validates a UUID as a version 4 UUID.
 * @param uuid The UUID to validate.
 * @returns True when the UUID is valid and has version 4.
 */
export function validateV4(uuid: unknown): boolean {
  return validate(uuid, 4)
}

/**
 * Validates a UUID as a version 5 UUID.
 * @param uuid The UUID to validate.
 * @returns True when the UUID is valid and has version 5.
 */
export function validateV5(uuid: unknown): boolean {
  return validate(uuid, 5)
}

/**
 * Validates a UUID as a version 6 UUID.
 * @param uuid The UUID to validate.
 * @returns True when the UUID is valid and has version 6.
 */
export function validateV6(uuid: unknown): boolean {
  return validate(uuid, 6)
}

/**
 * Validates a UUID as a version 7 UUID.
 * @param uuid The UUID to validate.
 * @returns True when the UUID is valid and has version 7.
 */
export function validateV7(uuid: unknown): boolean {
  return validate(uuid, 7)
}

/**
 * Validates a UUID as a version 8 UUID.
 * @param uuid The UUID to validate.
 * @returns True when the UUID is valid and has version 8.
 */
export function validateV8(uuid: unknown): boolean {
  return validate(uuid, 8)
}
