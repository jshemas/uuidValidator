import assert from 'node:assert/strict'
import test from 'node:test'
import validate, {
  validateV1,
  validateV2,
  validateV3,
  validateV4,
  validateV5,
  validateV6,
  validateV7,
  validateV8,
  version,
  unparse,
} from '../dist/esm/index.js'

const uuids = {
  1: '550e8400-e29b-11d4-a716-446655440000',
  2: '000003e8-e29b-21d4-a716-446655440000',
  3: 'f47ac10b-58cc-3372-a567-0e02b2c3d479',
  4: '550e8400-e29b-41d4-a716-446655440000',
  5: '550e8400-e29b-51d4-a716-446655440000',
  6: '550e8400-e29b-61d4-a716-446655440000',
  7: '019a1d7e-8f3a-7abc-8def-0123456789ab',
  8: '019a1d7e-8f3a-8abc-8def-0123456789ab',
}

test('validates every supported UUID version', () => {
  for (const [value, uuid] of Object.entries(uuids)) {
    assert.equal(validate(uuid), true)
    assert.equal(validate(uuid, Number(value)), true)
  }
})

test('exports version-specific validators', () => {
  const validators = [
    validateV1,
    validateV2,
    validateV3,
    validateV4,
    validateV5,
    validateV6,
    validateV7,
    validateV8,
  ]

  validators.forEach((validator, index) => {
    assert.equal(validator(uuids[index + 1]), true)
  })
})

test('reports extracted versions', () => {
  for (const [value, uuid] of Object.entries(uuids)) {
    assert.equal(version(uuid), Number(value))
  }
})

test('rejects malformed UUIDs and variant mismatches', () => {
  assert.equal(validate('not-a-uuid'), false)
  assert.equal(validate('550e8400-e29b-41d4-c716-446655440000'), false)
  assert.equal(validate(uuids[4], 5), false)
  assert.equal(validate({}), false)
})

test('accepts the nil and max UUIDs', () => {
  assert.equal(validate('00000000-0000-0000-0000-000000000000'), true)
  assert.equal(validate('ffffffff-ffff-ffff-ffff-ffffffffffff'), true)
  assert.equal(validate('00000000-0000-0000-0000-000000000000'.toUpperCase()), true)
  assert.equal(validate('ffffffff-ffff-ffff-ffff-ffffffffffff'.toUpperCase()), true)

  for (const version of [1, 2, 3, 4, 5, 6, 7, 8]) {
    assert.equal(validate('00000000-0000-0000-0000-000000000000', version), false)
    assert.equal(validate('ffffffff-ffff-ffff-ffff-ffffffffffff', version), false)
  }
})

test('validates UUID byte arrays', () => {
  const bytes = Uint8Array.from([
    0x55, 0x0e, 0x84, 0x00, 0xe2, 0x9b, 0x41, 0xd4,
    0xa7, 0x16, 0x44, 0x66, 0x55, 0x44, 0x00, 0x00,
  ])

  assert.equal(validate(bytes), true)
  assert.equal(validate(bytes.slice(0, 15)), false)
})

test('throws for an invalid explicit version', () => {
  assert.throws(() => validate(uuids[4], 9), /Invalid version provided/)
})

test('accepts uppercase UUID strings', () => {
  for (const uuid of Object.values(uuids)) {
    const uppercase = uuid.toUpperCase()
    assert.equal(validate(uppercase), true)
    assert.equal(version(uppercase), Number.parseInt(uppercase.charAt(14), 16))
  }

  assert.equal(validate('FFFFFFFF-FFFF-FFFF-FFFF-FFFFFFFFFFFF'), true)
})

test('validates RFC 9562 variant bits', () => {
  for (const variant of ['8', '9', 'a', 'b']) {
    assert.equal(validate(`550e8400-e29b-41d4-${variant}716-446655440000`), true)
  }

  for (const variant of ['7', 'c', 'd', 'e', 'f']) {
    assert.equal(validate(`550e8400-e29b-41d4-${variant}716-446655440000`), false)
  }
})

test('returns no version for unsupported or malformed UUID strings', () => {
  assert.equal(version('550e8400-e29b-01d4-a716-446655440000'), undefined)
  assert.equal(version('550e8400-e29b-91d4-a716-446655440000'), undefined)
  assert.equal(version('not-a-uuid'), undefined)
  assert.equal(version({}), undefined)
  assert.equal(version(new Uint8Array(16)), undefined)
  assert.equal(version(null), undefined)
  assert.equal(version(undefined), undefined)
})

test('nil and max UUIDs return version zero', () => {
  assert.equal(version('00000000-0000-0000-0000-000000000000'), 0)
  assert.equal(version('ffffffff-ffff-ffff-ffff-ffffffffffff'), 0)
  assert.equal(validateV4('00000000-0000-0000-0000-000000000000'), false)
  assert.equal(validateV4('ffffffff-ffff-ffff-ffff-ffffffffffff'), false)
})

test('rejects unsupported versions and mismatches in version-specific validators', () => {
  assert.equal(validate('550e8400-e29b-01d4-a716-446655440000'), false)
  assert.equal(validate('550e8400-e29b-91d4-a716-446655440000'), false)

  for (const [value, uuid] of Object.entries(uuids)) {
    for (const [otherValue] of Object.entries(uuids)) {
      if (value !== otherValue) {
        assert.equal(validate(uuid, Number(otherValue)), false)
      }
    }
  }

  assert.equal(validateV1(uuids[4]), false)
  assert.equal(validateV2(uuids[4]), false)
  assert.equal(validateV3(uuids[4]), false)
  assert.equal(validateV5(uuids[4]), false)
  assert.equal(validateV6(uuids[4]), false)
  assert.equal(validateV7(uuids[4]), false)
  assert.equal(validateV8(uuids[4]), false)
})

test('throws for every invalid explicit version shape', () => {
  for (const invalidVersion of [0, -1, 9, 1.5, NaN, Infinity]) {
    assert.throws(
      () => validate(uuids[4], invalidVersion),
      /Invalid version provided/,
    )
  }
})

test('rejects UUID strings with unexpected formatting', () => {
  const uuid = uuids[4]
  assert.equal(validate(` ${uuid}`), false)
  assert.equal(validate(`${uuid} `), false)
  assert.equal(validate(`{${uuid}}`), false)
  assert.equal(validate(uuid.replaceAll('-', '')), false)
  assert.equal(validate(uuid.replace('-', '_')), false)
})

test('validates byte arrays at exact and boundary lengths', () => {
  const bytes = Uint8Array.from([
    0x55, 0x0e, 0x84, 0x00, 0xe2, 0x9b, 0x41, 0xd4,
    0xa7, 0x16, 0x44, 0x66, 0x55, 0x44, 0x00, 0x00,
  ])

  assert.equal(validate(bytes), true)
  assert.equal(validate(new Uint8Array(15)), false)
  assert.equal(validate(new Uint8Array(17)), true)
  assert.equal(unparse(bytes), uuids[4])
  assert.equal(unparse(bytes, 0), uuids[4])
  assert.equal(unparse(bytes, -1), undefined)
  assert.equal(unparse(bytes, 1), undefined)
})

test('converts 16 bytes from a valid offset', () => {
  const prefix = Uint8Array.from([0xde, 0xad, 0xbe, 0xef])
  const uuidBytes = Uint8Array.from([
    0x55, 0x0e, 0x84, 0x00, 0xe2, 0x9b, 0x41, 0xd4,
    0xa7, 0x16, 0x44, 0x66, 0x55, 0x44, 0x00, 0x00,
  ])
  const withPrefix = Uint8Array.from([...prefix, ...uuidBytes])

  assert.equal(unparse(withPrefix, 4), uuids[4])
  assert.equal(validate(withPrefix), false)
  assert.equal(validate(withPrefix.slice(4)), true)
})

test('default export exposes the callable and utility APIs', () => {
  assert.equal(validate.validate(uuids[4]), true)
  assert.equal(validate.validate(uuids[4], 4), true)
  assert.equal(validate.validateV4(uuids[4]), true)
  assert.equal(validate.version(uuids[4]), 4)

  const bytes = Uint8Array.from([
    0x55, 0x0e, 0x84, 0x00, 0xe2, 0x9b, 0x41, 0xd4,
    0xa7, 0x16, 0x44, 0x66, 0x55, 0x44, 0x00, 0x00,
  ])
  assert.equal(validate.unparse(bytes), uuids[4])
})
