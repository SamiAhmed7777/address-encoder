import { describe, expect, test } from 'bun:test'
import { hexToBytes } from '@noble/hashes/utils'
import { decodeTriAddress, encodeTriAddress } from './tri.js'

describe.each([
  {
    text: 'TWrw4PfBWQkanfBfEVrAhLkhjyJaMQLNE6',
    hex: '76a914e52ad667f06016fd1e318eb99fed679aacbe300f88ac',
  },
  {
    text: 'TDrHzzu8pwHh1i4p2UwCFcQi3ktsBXpDDy',
    hex: '76a9142a91c3ab2010e32be5c9076822c59aca191a189688ac',
  },
  {
    text: 'CGTun4vhDQ21E6xykS3MAwGSiowvr8QjBH',
    hex: 'a914000102030405060708090a0b0c0d0e0f1011121387',
  },
])('tri address', ({ text, hex }) => {
  test(`encode: ${text}`, () => {
    expect(encodeTriAddress(hexToBytes(hex))).toEqual(text)
  })
  test(`decode: ${text}`, () => {
    expect(decodeTriAddress(text)).toEqual(hexToBytes(hex))
  })
})

test.each([
  '',
  'TWrw4PfBWQkanfBfEVrAhLkhjyJaMQLNE7',
  ' TWrw4PfBWQkanfBfEVrAhLkhjyJaMQLNE6',
  'mfWyW5fc9NUj75YAnFgoRLrjxgLDn2MMth',
  '2MsFFCK16VhsCcvPXruztdzzcTZEQCbNKjJ',
  '2D2adLM3UKy4Z4giRbReR6gjWuvHUqB',
  '6vgvk4qnsmShSQbFebkJhTatCtYFKNmMv',
  '2zSbBJLsKQuNb5Cri2XNJp29JH6HqBGqMGn7',
])('reject invalid address %s', (text) => {
  expect(() => decodeTriAddress(text)).toThrow()
})

test.each([
  '',
  '76a913e52ad667f06016fd1e318eb99fed679aacbe300f88ac',
  '76a914e52ad667f06016fd1e318eb99fed679aacbe300f88ad',
  'a915000102030405060708090a0b0c0d0e0f1011121387',
  'a914000102030405060708090a0b0c0d0e0f1011121388',
  '0014000102030405060708090a0b0c0d0e0f10111213',
])('reject invalid script %s', (hex) => {
  expect(() => encodeTriAddress(hexToBytes(hex))).toThrow()
})
