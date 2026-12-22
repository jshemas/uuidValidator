import { unparse } from './lib/unparse';
import { validate, validateV1, validateV2, validateV3, validateV4, validateV5, validateV6, validateV7, validateV8 } from './lib/validate';
import { extractVersion } from './lib/version';
import type { UUIDVersion } from './lib/types';
/**
 * Callable UUID validator with version and byte conversion utilities.
 */
export interface UUIDValidator {
    /**
     * Validates a UUID, optionally requiring an expected version.
     * @param uuid The UUID to validate.
     * @param version An optional expected UUID version.
     */
    (uuid: unknown, version?: UUIDVersion): boolean;
    /**
     * Extracts the version from a UUID string.
     * @param uuid The UUID to inspect.
     */
    version(uuid: unknown): UUIDVersion | 0 | undefined;
    /**
     * Validates a UUID, optionally requiring an expected version.
     * @param uuid The UUID to validate.
     * @param version An optional expected UUID version.
     */
    validate(uuid: unknown, version?: UUIDVersion): boolean;
    /** Validates a version 1 UUID. */
    validateV1(uuid: unknown): boolean;
    /** Validates a version 2 UUID. */
    validateV2(uuid: unknown): boolean;
    /** Validates a version 3 UUID. */
    validateV3(uuid: unknown): boolean;
    /** Validates a version 4 UUID. */
    validateV4(uuid: unknown): boolean;
    /** Validates a version 5 UUID. */
    validateV5(uuid: unknown): boolean;
    /** Validates a version 6 UUID. */
    validateV6(uuid: unknown): boolean;
    /** Validates a version 7 UUID. */
    validateV7(uuid: unknown): boolean;
    /** Validates a version 8 UUID. */
    validateV8(uuid: unknown): boolean;
    /** Converts bytes to a canonical UUID string. */
    unparse(uuid: Uint8Array, offset?: number): string | undefined;
}
/**
 * Extracts a UUID version from string input.
 * @param uuid The UUID to inspect.
 * @returns The detected version, zero for nil or maximum UUIDs, or undefined.
 */
declare function getVersion(uuid: unknown): UUIDVersion | 0 | undefined;
/**
 * Default callable UUID validator.
 */
declare const validator: typeof validate & {
    version: typeof getVersion;
    validate: typeof validate;
    validateV1: typeof validateV1;
    validateV2: typeof validateV2;
    validateV3: typeof validateV3;
    validateV4: typeof validateV4;
    validateV5: typeof validateV5;
    validateV6: typeof validateV6;
    validateV7: typeof validateV7;
    validateV8: typeof validateV8;
    unparse: typeof unparse;
};
/**
 * Default callable UUID validator.
 */
export default validator;
/**
 * UUID validation, version extraction, and byte conversion utilities.
 */
export { extractVersion as version, unparse, validate, validateV1, validateV2, validateV3, validateV4, validateV5, validateV6, validateV7, validateV8, };
/**
 * UUID input and version types.
 */
export type { UUIDInput, UUIDVersion } from './lib/types';
