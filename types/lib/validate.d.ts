import type { UUIDVersion } from './types';
/**
 * Validates a UUID string or byte sequence.
 * @param uuid The UUID to validate.
 * @param version An optional expected UUID version.
 * @returns True when the UUID is valid and matches the optional version.
 * @throws Invalid version provided when an explicit version is outside 1–8.
 */
export declare function validate(uuid: unknown, version?: UUIDVersion): boolean;
/**
 * Validates a UUID as a version 1 UUID.
 * @param uuid The UUID to validate.
 * @returns True when the UUID is valid and has version 1.
 */
export declare function validateV1(uuid: unknown): boolean;
/**
 * Validates a UUID as a version 2 UUID.
 * @param uuid The UUID to validate.
 * @returns True when the UUID is valid and has version 2.
 */
export declare function validateV2(uuid: unknown): boolean;
/**
 * Validates a UUID as a version 3 UUID.
 * @param uuid The UUID to validate.
 * @returns True when the UUID is valid and has version 3.
 */
export declare function validateV3(uuid: unknown): boolean;
/**
 * Validates a UUID as a version 4 UUID.
 * @param uuid The UUID to validate.
 * @returns True when the UUID is valid and has version 4.
 */
export declare function validateV4(uuid: unknown): boolean;
/**
 * Validates a UUID as a version 5 UUID.
 * @param uuid The UUID to validate.
 * @returns True when the UUID is valid and has version 5.
 */
export declare function validateV5(uuid: unknown): boolean;
/**
 * Validates a UUID as a version 6 UUID.
 * @param uuid The UUID to validate.
 * @returns True when the UUID is valid and has version 6.
 */
export declare function validateV6(uuid: unknown): boolean;
/**
 * Validates a UUID as a version 7 UUID.
 * @param uuid The UUID to validate.
 * @returns True when the UUID is valid and has version 7.
 */
export declare function validateV7(uuid: unknown): boolean;
/**
 * Validates a UUID as a version 8 UUID.
 * @param uuid The UUID to validate.
 * @returns True when the UUID is valid and has version 8.
 */
export declare function validateV8(uuid: unknown): boolean;
