import type { CheckedCoin } from '../types.js'
import {
  createBase58VersionedDecoder,
  createBase58VersionedEncoder,
} from '../utils/base58.js'

const name = 'tri'
const coinType = 2223

const p2pkhVersions = [new Uint8Array([65])]
const p2shVersions = [new Uint8Array([28])]
const encode = createBase58VersionedEncoder(p2pkhVersions[0], p2shVersions[0])
const decode = createBase58VersionedDecoder(p2pkhVersions, p2shVersions)

// Only standard 20-byte P2PKH and P2SH destinations are supported.
const checkScript = (script: Uint8Array) => {
  if (
    (script.length === 25 &&
      script[0] === 0x76 &&
      script[1] === 0xa9 &&
      script[2] === 20 &&
      script[23] === 0x88 &&
      script[24] === 0xac) ||
    (script.length === 23 &&
      script[0] === 0xa9 &&
      script[1] === 20 &&
      script[22] === 0x87)
  ) {
    return script
  }
  throw new Error('Unrecognised address format')
}

export const encodeTriAddress = (script: Uint8Array) =>
  encode(checkScript(script))

export const decodeTriAddress = (text: string) => {
  if (text.length < 26 || text.length > 35)
    throw new Error('Unrecognised address format')
  const script = checkScript(decode(text))
  if (encode(script) !== text) throw new Error('Unrecognised address format')
  return script
}

export const tri = {
  name,
  coinType,
  encode: encodeTriAddress,
  decode: decodeTriAddress,
} as const satisfies CheckedCoin
