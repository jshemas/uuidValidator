# uuid-validator

TypeScript-first UUID validation for versions 1–8, nil UUIDs, max UUIDs, strings, and byte arrays.

## Installation

```sh
npm install uuid-validator
```

## Usage

### ESM

```ts
import validate, { validateV4, validateV7, version } from 'uuid-validator'

validate('550e8400-e29b-41d4-a716-446655440000')

validateV4('550e8400-e29b-41d4-a716-446655440000')

validateV7('019a1d7e-8f3a-7abc-8def-0123456789ab')

version('550e8400-e29b-41d4-a716-446655440000')
```

### CommonJS

```js
const validate = require('uuid-validator')

validate('550e8400-e29b-41d4-a716-446655440000')
validate.validateV4('550e8400-e29b-41d4-a716-446655440000')
validate.version('550e8400-e29b-41d4-a716-446655440000')
```

## API

### `validate(uuid, version?)`

Validates a UUID string or `Uint8Array`. The optional version must be between 1 and 8. An invalid explicit version throws `Invalid version provided.`.

```ts
validate('550e8400-e29b-41d4-a716-446655440000')
validate('550e8400-e29b-41d4-a716-446655440000', 4)
validate(new Uint8Array([
  0x55, 0x0e, 0x84, 0x00, 0xe2, 0x9b, 0x41, 0xd4,
  0xa7, 0x16, 0x44, 0x66, 0x55, 0x44, 0x00, 0x00,
]))
```

### Version-specific functions

Use `validateV1` through `validateV8` to require a specific UUID version.

```ts
import {
  validateV1,
  validateV2,
  validateV3,
  validateV4,
  validateV5,
  validateV6,
  validateV7,
  validateV8,
} from 'uuid-validator'
```

### `version(uuid)`

Extracts the version from a UUID string. Nil and max UUIDs return `0`; malformed UUID strings return `undefined`.

```ts
version('550e8400-e29b-41d4-a716-446655440000') // 4
version('00000000-0000-0000-0000-000000000000') // 0
version('not-a-uuid') // undefined
```

### `unparse(bytes, offset?)`

Converts 16 bytes, beginning at the optional offset, into a canonical UUID string.

```ts
import { unparse } from 'uuid-validator'

unparse(new Uint8Array([
  0x55, 0x0e, 0x84, 0x00, 0xe2, 0x9b, 0x41, 0xd4,
  0xa7, 0x16, 0x44, 0x66, 0x55, 0x44, 0x00, 0x00,
]))
```

Returns `undefined` when the byte sequence does not contain 16 available bytes.

### Types

The package exports `UUIDVersion` and `UUIDInput`.

```ts
import type { UUIDInput, UUIDVersion } from 'uuid-validator'
```

You can also import types from the package's types subpath:

```ts
import type { UUIDInput, UUIDVersion } from 'uuid-validator/types'
```

## Requirements

- Node.js 18 or newer
- TypeScript declarations are included

## Development

```sh
npm run ci
```

## Support

If uuid-validator helps your project, please consider [sponsoring its maintenance](https://github.com/sponsors/jshemas). Sponsorship supports dependency updates, bug fixes, compatibility testing, documentation, and improvements to the library.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE).

## Security

See [SECURITY.md](SECURITY.md) for security reporting instructions.
