import { expect, test } from 'bun:test'
import { getCoderByCoinNameAsync, getCoderByCoinTypeAsync } from '../async.js'
import { getCoderByCoinName, getCoderByCoinType } from '../index.js'

test('Triangles resolves by registered name and coin type', async () => {
  const address = 'TWrw4PfBWQkanfBfEVrAhLkhjyJaMQLNE6'
  const coders = [
    getCoderByCoinName('tri'),
    getCoderByCoinType(2223),
    await getCoderByCoinNameAsync('tri'),
    await getCoderByCoinTypeAsync(2223),
  ]
  for (const coder of coders) {
    expect(coder.name).toBe('tri')
    expect(coder.coinType).toBe(2223)
    expect(coder.encode(coder.decode(address))).toBe(address)
  }
})
