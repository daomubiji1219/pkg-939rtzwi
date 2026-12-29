'use strict';

const paginate = require('../src/index');

describe('paginate', () => {
  const data = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  test('returns the first page slice and total pages', () => {
    const result = paginate(data, 1, 3);
    expect(result.items).toEqual([1, 2, 3]);
    expect(result.page).toBe(1);
    expect(result.pageSize).toBe(3);
    expect(result.totalItems).toBe(10);
    expect(result.totalPages).toBe(4);
  });

  test('returns a middle page slice', () => {
    const result = paginate(data, 2, 3);
    expect(result.items).toEqual([4, 5, 6]);
    expect(result.totalPages).toBe(4);
  });

  test('returns the last partial page slice', () => {
    const result = paginate(data, 4, 3);
    expect(result.items).toEqual([10]);
    expect(result.totalPages).toBe(4);
  });

  test('returns an empty slice when page is beyond the last page', () => {
    const result = paginate(data, 5, 3);
    expect(result.items).toEqual([]);
    expect(result.totalPages).toBe(4);
  });

  test('handles an empty array', () => {
    const result = paginate([], 1, 5);
    expect(result.items).toEqual([]);
    expect(result.totalItems).toBe(0);
    expect(result.totalPages).toBe(0);
  });

  test('handles pageSize larger than the array length', () => {
    const result = paginate([1, 2], 1, 10);
    expect(result.items).toEqual([1, 2]);
    expect(result.totalPages).toBe(1);
  });

  test('handles pageSize equal to 1', () => {
    const result = paginate([1, 2, 3], 2, 1);
    expect(result.items).toEqual([2]);
    expect(result.totalPages).toBe(3);
  });

  test('does not mutate the original array', () => {
    const original = [1, 2, 3, 4];
    const copy = original.slice();
    paginate(original, 1, 2);
    expect(original).toEqual(copy);
  });

  test('throws TypeError when items is not an array', () => {
    expect(() => paginate('not-an-array', 1, 2)).toThrow(TypeError);
    expect(() => paginate(null, 1, 2)).toThrow(TypeError);
    expect(() => paginate(undefined, 1, 2)).toThrow(TypeError);
  });

  test('throws RangeError for invalid pageSize', () => {
    expect(() => paginate(data, 1, 0)).toThrow(RangeError);
    expect(() => paginate(data, 1, -1)).toThrow(RangeError);
    expect(() => paginate(data, 1, 1.5)).toThrow(RangeError);
    expect(() => paginate(data, 1, '3')).toThrow(RangeError);
  });

  test('throws RangeError for invalid page', () => {
    expect(() => paginate(data, 0, 3)).toThrow(RangeError);
    expect(() => paginate(data, -1, 3)).toThrow(RangeError);
    expect(() => paginate(data, 1.5, 3)).toThrow(RangeError);
    expect(() => paginate(data, '1', 3)).toThrow(RangeError);
  });
});
