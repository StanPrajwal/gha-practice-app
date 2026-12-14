import { describe, expect, it } from 'vitest';
import { add, divide, multiply, subtract } from '../src/utils/math.js';

describe('math utils', () => {
  it('adds', () => expect(add(2, 3)).toBe(5));
  it('subtracts', () => expect(subtract(5, 3)).toBe(2));
  it('multiplies', () => expect(multiply(4, 3)).toBe(12));
  it('divides', () => expect(divide(10, 2)).toBe(6));
  it('throws on divide by zero', () => expect(() => divide(1, 0)).toThrow('Cannot divide by zero'));
});
