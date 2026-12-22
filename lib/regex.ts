/**
 * Matches supported UUID versions and RFC 9562 variants.
 */
export const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

/**
 * Matches the all-zero nil UUID.
 */
export const NIL_UUID_PATTERN =
  /^00000000-0000-0000-0000-000000000000$/i

/**
 * Matches the all-ones maximum UUID.
 */
export const MAX_UUID_PATTERN =
  /^ffffffff-ffff-ffff-ffff-ffffffffffff$/i
