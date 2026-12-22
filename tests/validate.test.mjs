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
