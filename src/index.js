'use strict';

/**
 * Paginate an array-like collection.
 *
 * @param {Array} items - The collection to paginate.
 * @param {number} page - 1-based page number.
 * @param {number} pageSize - Number of items per page (positive integer).
 * @returns {{items: Array, page: number, pageSize: number, totalItems: number, totalPages: number}}
 */
function paginate(items, page, pageSize) {
  if (!Array.isArray(items)) {
    throw new TypeError('items must be an array');
  }

  if (!Number.isInteger(pageSize) || pageSize <= 0) {
    throw new RangeError('pageSize must be a positive integer');
  }

  if (!Number.isInteger(page) || page < 1) {
    throw new RangeError('page must be a positive integer');
  }

  const totalItems = items.length;
  const totalPages = Math.ceil(totalItems / pageSize);
  const start = (page - 1) * pageSize;
  const end = start + pageSize;

  return {
    items: items.slice(start, end),
    page,
    pageSize,
    totalItems,
    totalPages,
  };
}

module.exports = paginate;
module.exports.paginate = paginate;
module.exports.default = paginate;
